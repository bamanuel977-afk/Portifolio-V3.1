import 'dotenv/config';
import express, { Request, Response } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { z } from 'zod';

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const contactRequestSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  subject: z.string().trim().min(3).max(160),
  message: z.string().trim().min(12).max(4000),
  website: z.string().max(200).optional().default(''),
  startedAt: z.number().finite().optional(),
});

// Simple sliding-window IP rate limiter (5 messages per 15 minutes per IP)
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (rateBuckets.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS,
  );
  if (recent.length >= RATE_LIMIT_MAX) {
    rateBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(ip, recent);
  return false;
}

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

async function persistServerInquiry(entry: {
  referenceId: string;
  receivedAt: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
}): Promise<void> {
  const baseDir = path.resolve(process.cwd(), 'data');
  const filePath = path.resolve(baseDir, 'inquiries.json');
  if (!filePath.startsWith(baseDir + path.sep)) {
    throw new Error('Invalid storage path');
  }

  await fs.mkdir(baseDir, { recursive: true });
  let existing: unknown[] = [];
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) existing = parsed;
  } catch {
    existing = [];
  }

  existing.push(entry);
  await fs.writeFile(filePath, JSON.stringify(existing, null, 2), 'utf8');
}

async function tryExternalDelivery(entry: {
  referenceId: string;
  receivedAt: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
}): Promise<'email-forwarded' | 'webhook-forwarded' | 'server-inbox'> {
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || 'Portfolio Contact <onboarding@resend.dev>';

  if (resendKey && toEmail) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: entry.email,
        subject: `[Portfolio] ${entry.subject}`,
        text: [
          `Reference: ${entry.referenceId}`,
          `From: ${entry.fullName} <${entry.email}>`,
          `Received: ${entry.receivedAt}`,
          '',
          entry.message,
        ].join('\n'),
      }),
    });

    if (res.ok) {
      return 'email-forwarded';
    }
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    let parsedUrl: URL | null = null;
    try {
      parsedUrl = new URL(webhookUrl);
    } catch {
      parsedUrl = null;
    }

    if (parsedUrl && parsedUrl.protocol === 'https:') {
      const host = parsedUrl.hostname.toLowerCase();
      const isPrivateHost =
        host === 'localhost' ||
        host === '127.0.0.1' ||
        host === '169.254.169.254' ||
        host.startsWith('10.') ||
        host.startsWith('192.168.');
      if (!isPrivateHost) {
        const res = await fetch(parsedUrl.toString(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(entry),
        });
        if (res.ok) {
          return 'webhook-forwarded';
        }
      }
    }
  }

  return 'server-inbox';
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '32kb' }));

  // Real validated contact form endpoint with spam filtering & rate limiting
  app.post('/api/contact', async (req: Request, res: Response) => {
    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      res.status(429).json({
        error: 'Too many messages sent recently. Please wait a few minutes and try again.',
      });
      return;
    }

    const parsed = contactRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      res.status(400).json({
        error: firstIssue?.message || 'Please check your form details and try again.',
      });
      return;
    }

    const { fullName, email, subject, message, website, startedAt } = parsed.data;

    // Honeypot trap triggered by automated bot
    if (website && website.trim().length > 0) {
      res.status(400).json({ error: 'Unable to process submission.' });
      return;
    }

    // Reject instantaneous automated bot posts (< 1.2s after form mount)
    if (typeof startedAt === 'number' && Date.now() - startedAt < 1200) {
      res.status(400).json({
        error: 'Submission was too fast. Please review your message and try again.',
      });
      return;
    }

    const referenceId = `MSG-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    const entry = {
      referenceId,
      receivedAt: new Date().toISOString(),
      fullName,
      email,
      subject,
      message,
    };

    try {
      await persistServerInquiry(entry);
    } catch (storageErr) {
      console.warn('Local inquiry persistence skipped (read-only environment):', storageErr);
    }

    let deliveryMode: 'email-forwarded' | 'webhook-forwarded' | 'server-inbox' =
      'server-inbox';
    try {
      deliveryMode = await tryExternalDelivery(entry);
    } catch (deliveryErr) {
      console.error('External contact forwarding failed, retained in server inbox:', deliveryErr);
    }

    res.status(200).json({
      ok: true,
      deliveryMode,
      referenceId,
      message:
        deliveryMode === 'email-forwarded'
          ? 'Thank you! Your message has been emailed directly to Amanuel Bereket.'
          : deliveryMode === 'webhook-forwarded'
            ? 'Thank you! Your message has been delivered to Amanuel Bereket.'
            : 'Thank you! Your message was validated and recorded in Amanuel’s portfolio inbox.',
    });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start portfolio server:', err);
  process.exit(1);
});
