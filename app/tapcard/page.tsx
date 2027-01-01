import React from 'react';
import type { Metadata } from 'next';
import {
  ArrowRight, Nfc, QrCode, Star, MessageSquareReply, ShieldCheck, Phone, MessageCircle,
  IndianRupee, Gift, Clock, Pencil, UserPlus,
} from 'lucide-react';
import JsonLd from '@/components/seo/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import { SITE_URL, TAPCARD_WA, waLink } from '@/lib/site';

const TAPCARD_URL = 'https://tap.zeye.app';
const SIGNUP_URL = `${TAPCARD_URL}/login?next=/dashboard`;
const DEMO_URL = `${TAPCARD_URL}/Demo2Bk`;

export const metadata: Metadata = {
  title: 'TapCard: NFC & QR Google Review Cards for Shops in India',
  description:
    'TapCard by Rapid Corp: NFC and QR review cards for small shops. Get more Google reviews, reply from one place, share WhatsApp, UPI and timings. Start free for 45 days.',
  alternates: { canonical: `${SITE_URL}/tapcard` },
  openGraph: {
    title: 'TapCard: NFC & QR Google Review Cards',
    description: 'More Google reviews for small shops. Tap or scan, no app needed. A product of Rapid Corp.',
    url: `${SITE_URL}/tapcard`,
    images: ['/og-image.png'],
  },
};

const steps = [
  { title: 'Fill in your details', desc: 'Shop name, phone, WhatsApp, Google review link, UPI and timings. Takes about 5 minutes.' },
  { title: 'Print your card', desc: 'Download a print-ready card with a QR code. Add an NFC chip, or order a card from us.' },
  { title: 'Customers tap or scan', desc: 'Their phone opens your page. They leave a review, call, WhatsApp, pay or save your number. No app needed.' },
];

const reviewFeatures = [
  { icon: Star, title: 'More Google reviews', desc: 'One tap takes the customer straight to your Google review page.' },
  { icon: MessageSquareReply, title: 'See and reply to reviews', desc: 'Connect your own Google Business Profile to see new reviews and send replies from TapCard.' },
  { icon: ShieldCheck, title: 'You stay in control', desc: 'Auto-reply is optional. Replies to negative reviews always wait for your approval.' },
];

const pageFeatures = [
  { icon: UserPlus, title: 'Saves your number', desc: 'One button adds you to the customer’s contacts, with your logo.' },
  { icon: MessageCircle, title: 'WhatsApp and call', desc: 'Buttons that start a chat or a call.' },
  { icon: IndianRupee, title: 'UPI payment link', desc: 'Customers can pay you from the page.' },
  { icon: Gift, title: 'Scratch-card offers', desc: 'Customers scratch to win a one-time code, and you get their name and WhatsApp number.' },
  { icon: Clock, title: 'Shows if you’re open', desc: 'Your timings, with “Open now” worked out for the customer.' },
  { icon: Pencil, title: 'Change it anytime', desc: 'Edit your page online. The printed card stays the same.' },
];

const faqs = [
  { q: 'Does the customer need an app?', a: 'No. Tapping the NFC card or scanning the QR code opens your page in the phone’s browser.' },
  { q: 'Which phones work with the NFC card?', a: 'Most Android phones and iPhones can read NFC cards. Any phone camera can scan the QR code printed on the same card.' },
  { q: 'How much does TapCard cost?', a: 'You can start free for 45 days with no card details. After that, renew to keep your link live. Message us on WhatsApp at +91 78771 50691 for current prices and printed cards.' },
  { q: 'Will TapCard reply to bad reviews on its own?', a: 'No. Auto-reply is optional, and a reply to a negative review is only sent after you approve it.' },
  { q: 'Who is TapCard for?', a: 'Shops, salons, clinics, restaurants and sales staff who want more Google reviews and an easy way for customers to contact or pay them.' },
];

export default function TapCardPage() {
  return (
    <div className="bg-white">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'TapCard',
          url: TAPCARD_URL,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          description: 'NFC and QR review cards for small shops, with Google Business Profile review replies.',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR', description: 'Free for 45 days' },
          publisher: { '@type': 'Organization', name: 'Rapid Corp', url: SITE_URL },
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }}
      />
      <Breadcrumbs items={[{ label: 'TapCard' }]} />

      {/* Hero */}
      <section className="py-12 sm:py-20 border-b border-surface-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="px-3 py-1 rounded-full bg-primary-soft text-primary text-xs font-bold uppercase tracking-wider">
              A product of Rapid Corp
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight">
              TapCard: NFC &amp; QR review cards for your shop
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed">
              Customers tap the card or scan the QR code and leave a Google review in seconds. Connect your Google
              Business Profile to see new reviews and reply, all from one place.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={SIGNUP_URL}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-primary text-white font-semibold text-sm shadow-md shadow-primary/20 hover:bg-primary-dark transition-colors"
              >
                Make my card, free <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={DEMO_URL}
                target="_blank"
                rel="noopener"
                className="px-6 py-3.5 rounded-lg border border-surface-line text-ink font-semibold text-sm hover:bg-surface-soft transition-colors"
              >
                See a live example
              </a>
            </div>
            <p className="text-xs text-muted">Free for 45 days. No card details needed.</p>
          </div>

          {/* Card illustration */}
          <div className="flex justify-center" aria-hidden="true">
            <div className="relative w-full max-w-sm aspect-[1.6] rounded-2xl bg-gradient-to-br from-primary to-primary-dark text-white p-6 shadow-2xl flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-lg font-bold">Your Shop Name</div>
                  <div className="text-xs text-primary-soft">Tap or scan to review us</div>
                </div>
                <Nfc className="w-8 h-8" />
              </div>
              <div className="flex items-end justify-between">
                <div className="flex gap-0.5 text-yellow-300">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <div className="w-16 h-16 rounded-lg bg-white text-ink flex items-center justify-center">
                  <QrCode className="w-12 h-12" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-surface-soft border-b border-surface-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-ink">How it works</h2>
          <ol className="grid md:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <li key={s.title} className="p-6 rounded-xl bg-white border border-surface-line space-y-2">
                <div className="w-8 h-8 rounded-full bg-primary text-white text-sm font-bold flex items-center justify-center">
                  {i + 1}
                </div>
                <h3 className="text-lg font-bold text-ink">{s.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-16 border-b border-surface-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-ink">Google reviews, handled</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {reviewFeatures.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="p-6 rounded-xl bg-surface-tint border border-surface-line space-y-3">
                <Icon className="w-6 h-6 text-primary" />
                <h3 className="text-lg font-bold text-ink">{title}</h3>
                <p className="text-sm text-muted leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Page features */}
      <section className="py-16 bg-surface-soft border-b border-surface-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-ink">Everything customers need, on one link</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pageFeatures.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex gap-4 p-5 rounded-xl bg-white border border-surface-line">
                <Icon className="w-6 h-6 text-primary shrink-0" />
                <div>
                  <h3 className="font-bold text-ink">{title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 border-b border-surface-line">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-ink">Questions</h2>
          <div className="divide-y divide-surface-line border-y border-surface-line">
            {faqs.map((f) => (
              <details key={f.q} className="py-4">
                <summary className="font-semibold text-ink cursor-pointer">{f.q}</summary>
                <p className="mt-2 text-sm text-muted leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold">Get more Google reviews this week</h2>
          <p className="text-primary-soft">Make your card online, or ask us for printed NFC cards for your shop.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={SIGNUP_URL}
              target="_blank"
              rel="noopener"
              className="px-6 py-3.5 rounded-lg bg-white text-primary font-bold text-sm hover:bg-surface-soft transition-colors"
            >
              Make my card, free
            </a>
            <a
              href={waLink('Hello, I want TapCard NFC review cards for my shop. Please share the price.', TAPCARD_WA)}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-primary-dark border border-white/20 font-bold text-sm hover:bg-primary-dark/80 transition-colors"
            >
              <Phone className="w-4 h-4" /> Order cards on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
