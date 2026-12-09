export interface ContactPayload {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  /** Honeypot spam trap — must remain empty for genuine submissions */
  website?: string;
  /** Timestamp when the form mounted to deter instant bot posts */
  startedAt: number;
}

export interface ContactResponse {
  ok: boolean;
  deliveryMode: 'email-forwarded' | 'webhook-forwarded' | 'server-inbox';
  referenceId: string;
  message: string;
}

export async function submitContactMessage(
  payload: ContactPayload,
): Promise<ContactResponse> {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Requested-With': 'XMLHttpRequest',
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      data?.error ||
        'We could not deliver your message right now. Please try again in a moment.',
    );
  }

  return data as ContactResponse;
}
