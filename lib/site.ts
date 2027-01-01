export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://rapidcorp.in'
).replace(/\/+$/, '');

export const PHONE = '+919828519299';
export const waLink = (text: string, number = '919828519299') =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
// TapCard enquiries go to their own WhatsApp number.
export const TAPCARD_WA = '917877150691';
