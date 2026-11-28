export type AppPage = 'home' | 'download' | 'privacy-policy' | 'terms' | 'contact';

export interface NavLinkItem {
  id: string;
  label: string;
  type: 'section' | 'page';
  target: string;
  sectionId?: string;
  href: string;
  page?: AppPage;
}

/**
 * Single source of truth for navigation across all pages of the Billvault website.
 * Order strictly defined:
 * 1. Features     -> Home page section #features
 * 2. How it works -> Home page section #how-it-works
 * 3. Pricing      -> Home page section #pricing
 * 4. Security     -> Home page section #security
 * 5. FAQ          -> Home page section #faq
 * 6. Download     -> /download page
 * 7. Contact      -> /contact page
 */
export const NAV_LINKS: NavLinkItem[] = [
  {
    id: 'features',
    label: 'Features',
    type: 'section',
    target: '#features',
    sectionId: 'features',
    href: '#features',
  },
  {
    id: 'how-it-works',
    label: 'How it works',
    type: 'section',
    target: '#how-it-works',
    sectionId: 'how-it-works',
    href: '#how-it-works',
  },
  {
    id: 'pricing',
    label: 'Pricing',
    type: 'section',
    target: '#pricing',
    sectionId: 'pricing',
    href: '#pricing',
  },
  {
    id: 'security',
    label: 'Security',
    type: 'section',
    target: '#security',
    sectionId: 'security',
    href: '#security',
  },
  {
    id: 'faq',
    label: 'FAQ',
    type: 'section',
    target: '#faq',
    sectionId: 'faq',
    href: '#faq',
  },
  {
    id: 'download',
    label: 'Download',
    type: 'page',
    target: 'download',
    page: 'download',
    href: '/download',
  },
  {
    id: 'contact',
    label: 'Contact',
    type: 'page',
    target: 'contact',
    page: 'contact',
    href: '/contact',
  },
];
