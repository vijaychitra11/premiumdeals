export type DealCategory =
  | 'Music'
  | 'Video'
  | 'Gift Cards'
  | 'Books'
  | 'Lifestyle'
  | 'Guides'
  | 'AI Tools';

export interface DealItem {
  id: string;
  name: string;
  variant: string;
  description: string;
  price: number | null;
  outOfStock?: boolean;
  category: DealCategory;
  logoUrl?: string;
  surfaceColor: string;
  imageContain?: boolean;
  artType?: 'refund-guide' | 'telegram-channels' | 'chatgpt' | 'gemini';
}

export const TELEGRAM_SUPPORT_URL = 'https://t.me/Premiummdeals_bot';
export const INSTAGRAM_HANDLE = 'premiumdeal_77';
export const INSTAGRAM_SUPPORT_URL = 'https://www.instagram.com/premiumdeal_77/';
export const UPI_ID = 'vijaychitra@fam';
export const PAYEE_NAME = 'PREMIUM DEALS';

export const DEALS: DealItem[] = [
  {
    id: 'sp',
    name: 'Spotify Premium',
    variant: '3 Months',
    description: 'Ad-free music streaming with offline listening.',
    price: 69,
    category: 'Music',
    logoUrl: '/logos/logo_6.png',
    surfaceColor: '#0A0B0D',
    imageContain: true,
  },
  {
    id: 'ga',
    name: 'Gaana Plus',
    variant: '3 Months',
    description: 'Ad-free songs and downloads across Indian languages.',
    price: 29,
    category: 'Music',
    logoUrl: '/logos/logo_1.png',
    surfaceColor: '#C81E23',
    imageContain: false,
  },
  {
    id: 'sl',
    name: 'SonyLIV Premium',
    variant: '6 Months',
    description: 'Ad-free live sports, Sony originals, movies, and shows for 6 months.',
    price: 99,
    category: 'Video',
    surfaceColor: '#121024',
  },
  {
    id: 'cr',
    name: 'Crunchyroll Premium',
    variant: '2 Months',
    description: 'Ad-free anime streaming with new episodes right after Japan airing.',
    price: 49,
    category: 'Video',
    logoUrl: '/logos/logo_0.png',
    surfaceColor: '#DF6417',
    imageContain: false,
  },
  {
    id: 'nf',
    name: 'Netflix Premium 4K',
    variant: '1 Day',
    description: 'We gives you 8 keys. which one key is equal one day access. 8 keys equal to 1 week duration.',
    price: 49,
    category: 'Video',
    logoUrl: '/logos/logo_3.png',
    surfaceColor: '#0A0B0D',
    imageContain: true,
  },
  {
    id: 'pv',
    name: 'PVR Movie Tickets',
    variant: '₹200 Off · 2 Tickets',
    description: 'Instant ₹200 discount voucher valid on booking 2 movie tickets at PVR.',
    price: 69,
    category: 'Lifestyle',
    surfaceColor: '#15120A',
  },
  {
    id: 'pg',
    name: 'PVR ₹100 Gift Card',
    variant: '₹100 Value',
    description: '₹100 PVR Cinemas digital gift card redeemable on tickets and F&B.',
    price: 79,
    category: 'Gift Cards',
    surfaceColor: '#15120A',
  },
  {
    id: 'au',
    name: 'Audible Premium Plus',
    variant: '2 Months',
    description: 'Audiobooks and Audible Originals, one title credit a month.',
    price: 29,
    category: 'Books',
    logoUrl: '/logos/logo_5.jpg',
    surfaceColor: '#FFFFFF',
    imageContain: false,
  },
  {
    id: 'lk',
    name: 'Lenskart Gold',
    variant: '1 Year',
    description: 'Membership with offers on eyewear.',
    price: 19,
    category: 'Lifestyle',
    logoUrl: '/logos/logo_2.jpg',
    surfaceColor: '#1A1412',
    imageContain: false,
  },
  {
    id: 'sw',
    name: 'Swiggy JSON',
    variant: 'All Night & Free Cash',
    description: 'JSON method for claiming Swiggy all-night offers and free cash.',
    price: 19,
    category: 'Lifestyle',
    surfaceColor: '#1A1008',
  },
  {
    id: 'tn',
    name: 'Toing JSON',
    variant: 'Digital Offer',
    description: 'JSON offer configuration for claiming Toing app discounts and cashback offers.',
    price: 19,
    category: 'Lifestyle',
    surfaceColor: '#170E20',
  },
  {
    id: 'rf',
    name: 'Refund & Return Handling Guide',
    variant: 'Digital guide',
    description:
      'Return eligibility, refund tracking, and claim support guide for Myntra, Blinkit, and Zepto orders.',
    price: 79,
    category: 'Guides',
    surfaceColor: '#131926',
    artType: 'refund-guide',
  },
  {
    id: 'tg',
    name: '500+ International Selling & Reselling Channels',
    variant: 'Telegram list',
    description: 'A list of 500+ international Telegram channels for selling and reselling.',
    price: 49,
    category: 'Guides',
    surfaceColor: '#111827',
    artType: 'telegram-channels',
  },
  {
    id: 'gp',
    name: 'Google Play Redeem Code',
    variant: 'Digital Code',
    description: 'Official Google Play balance redeem code for apps, games, and subscriptions.',
    price: null,
    outOfStock: true,
    category: 'Gift Cards',
    surfaceColor: '#0E1418',
  },
  {
    id: 'bl',
    name: 'Blinkit Ice Cream',
    variant: '₹100 Off on ₹100',
    description: 'Get ₹100 instant off on ₹100+ Blinkit ice cream orders for quick delivery.',
    price: null,
    outOfStock: true,
    category: 'Lifestyle',
    surfaceColor: '#17150A',
  },
  {
    id: 'dm',
    name: "Domino's ₹100 Gift Card",
    variant: '₹100 Value',
    description: "₹100 Domino's Pizza digital gift card valid on app and web orders.",
    price: null,
    outOfStock: true,
    category: 'Gift Cards',
    surfaceColor: '#0D1320',
  },
  {
    id: 'cg',
    name: 'ChatGPT',
    variant: 'Subscription',
    description: 'AI chat assistant subscription.',
    price: null,
    outOfStock: true,
    category: 'AI Tools',
    surfaceColor: '#11221D',
    artType: 'chatgpt',
  },
  {
    id: 'gg',
    name: 'Google Gemini Pro',
    variant: 'Subscription',
    description: 'Google’s AI assistant subscription.',
    price: null,
    outOfStock: true,
    category: 'AI Tools',
    surfaceColor: '#111A2E',
    artType: 'gemini',
  },
];

export const formatInr = (amount: number): string =>
  `₹${amount.toLocaleString('en-IN')}`;
