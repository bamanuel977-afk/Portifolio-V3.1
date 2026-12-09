export interface SocialLinkItem {
  id: 'github' | 'email' | 'telegram';
  label: string;
  handle: string;
  url: string;
  isConfigured: boolean;
}

/**
 * Only configured links are shown to visitors.
 * GitHub is active; add your real email or Telegram here when you want them displayed.
 */
export const socialLinks: SocialLinkItem[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: 'bamanuel977-afk (Big-Aman)',
    url: 'https://github.com/bamanuel977-afk',
    isConfigured: true,
  },
  {
    id: 'email',
    label: 'Email',
    handle: '',
    url: '',
    isConfigured: false,
  },
  {
    id: 'telegram',
    label: 'Telegram',
    handle: '',
    url: '',
    isConfigured: false,
  },
];

export function isValidExternalHref(url: string): boolean {
  return (
    url.startsWith('https://') ||
    url.startsWith('http://') ||
    url.startsWith('mailto:')
  );
}

export function getActiveSocialLinks(): SocialLinkItem[] {
  return socialLinks.filter(
    (item) => item.isConfigured && isValidExternalHref(item.url),
  );
}
