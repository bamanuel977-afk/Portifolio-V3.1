import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, Loader2, Send, AlertCircle } from 'lucide-react';
import { submitContactMessage, ContactResponse } from '../services/contactService';

const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).')
    .max(120, 'Name must be 120 characters or fewer.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(160, 'Email must be 160 characters or fewer.'),
  subject: z
    .string()
    .trim()
    .min(3, 'Please enter a subject (at least 3 characters).')
    .max(160, 'Subject must be 160 characters or fewer.'),
  message: z
    .string()
    .trim()
    .min(12, 'Please write a message of at least 12 characters.')
    .max(4000, 'Message must be 4,000 characters or fewer.'),
  website: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const startedAtRef = useRef<number>(Date.now());
  const [serverError, setServerError] = useState<string | null>(null);
  const [result, setResult] = useState<ContactResponse | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: '',
      email: '',
      subject: '',
      message: '',
      website: '',
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setServerError(null);
    setResult(null);
    try {
      const response = await submitContactMessage({
        fullName: values.fullName,
        email: values.email,
        subject: values.subject,
        message: values.message,
        website: values.website || '',
        startedAt: startedAtRef.current,
      });
      setResult(response);
      reset();
      startedAtRef.current = Date.now();
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : 'Unable to send your message right now. Please try again.',
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="p-7 sm:p-8 rounded-xl bg-[#101010] hairline-border space-y-6"
    >
      {/* Hidden honeypot field for automated spam filtering */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('website')}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label
            htmlFor="contact-fullName"
            className="block text-sm font-medium text-[#FFFFFF]"
          >
            Full name
          </label>
          <input
            id="contact-fullName"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={Boolean(errors.fullName)}
            className="w-full px-4 py-3 rounded-lg bg-[#000000] hairline-border text-sm text-[#FFFFFF] placeholder:text-[#A3A3A3]/55 focus:border-[#D7FF00] focus:outline-none transition-colors"
            {...register('fullName')}
          />
          {errors.fullName && (
            <p role="alert" className="text-xs text-[#FF8A8A]">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-[#FFFFFF]"
          >
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            className="w-full px-4 py-3 rounded-lg bg-[#000000] hairline-border text-sm text-[#FFFFFF] placeholder:text-[#A3A3A3]/55 focus:border-[#D7FF00] focus:outline-none transition-colors"
            {...register('email')}
          />
          {errors.email && (
            <p role="alert" className="text-xs text-[#FF8A8A]">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-subject"
          className="block text-sm font-medium text-[#FFFFFF]"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          placeholder="What would you like to discuss?"
          aria-invalid={Boolean(errors.subject)}
          className="w-full px-4 py-3 rounded-lg bg-[#000000] hairline-border text-sm text-[#FFFFFF] placeholder:text-[#A3A3A3]/55 focus:border-[#D7FF00] focus:outline-none transition-colors"
          {...register('subject')}
        />
        {errors.subject && (
          <p role="alert" className="text-xs text-[#FF8A8A]">
            {errors.subject.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-[#FFFFFF]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder="Write your message..."
          aria-invalid={Boolean(errors.message)}
          className="w-full px-4 py-3 rounded-lg bg-[#000000] hairline-border text-sm text-[#FFFFFF] placeholder:text-[#A3A3A3]/55 focus:border-[#D7FF00] focus:outline-none transition-colors resize-y"
          {...register('message')}
        />
        {errors.message && (
          <p role="alert" className="text-xs text-[#FF8A8A]">
            {errors.message.message}
          </p>
        )}
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 rounded-lg bg-[#1A0D0D] border border-[#FF8A8A]/40 text-sm text-[#FFD4D4]"
        >
          <AlertCircle className="w-5 h-5 text-[#FF8A8A] shrink-0 mt-0.5" />
          <span>{serverError}</span>
        </div>
      )}

      {result && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-3 p-4 rounded-lg bg-[#0E1400] border border-[#D7FF00]/45 text-sm text-[#FFFFFF]"
        >
          <CheckCircle2 className="w-5 h-5 text-[#D7FF00] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-medium text-[#FFFFFF]">{result.message}</p>
            <p className="text-xs font-mono text-[#A3A3A3]">
              Reference: {result.referenceId}
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-end pt-1">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#D7FF00] text-[#000000] text-sm font-semibold hover:bg-[#E6FF66] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Send Message</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
