// Central site configuration — edit availability or domain settings here.

export const AVAILABILITY_STATUS = 'Now taking new projects';

export const SITE_URL = (
  import.meta.env.NEXT_PUBLIC_SITE_URL ||
  import.meta.env.VITE_SITE_URL ||
  'https://vantage-point-rho.vercel.app'
).replace(/\/+$/, '');

export const DEFAULT_OG_IMAGE = '/images/og-image.png';

export const PHONE_NUMBER = '+254758850766';
export const WHATSAPP_NUMBER = '254758850766';
