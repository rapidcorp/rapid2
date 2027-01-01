import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Return & Refund Policy',
  description:
    'Rapid Corp return and refund policy: all sales are final. No returns, exchanges or refunds. Warranty service as per the brand or the warranty shown on your invoice.',
  alternates: { canonical: `${SITE_URL}/return-policy` },
};

const sections: [string, string[]][] = [
  [
    'All sales are final',
    [
      'Rapid Corp does not accept returns, exchanges or refunds on any product once it has been billed or delivered.',
      'This applies to new and refurbished products, parts, accessories, networking and security equipment, and made-to-order items.',
      'Please confirm the exact model, specifications and compatibility with us before you order. We are happy to help you choose.',
    ],
  ],
  [
    'Warranty',
    [
      'Products with a manufacturer warranty are covered by that brand’s own warranty terms. Repair or replacement is decided by the brand’s service centre.',
      'Where a product page or your invoice shows a Rapid Corp warranty period (for example on refurbished laptops and desktops), we will repair the product, or replace the faulty part, within that period.',
      'Warranty does not cover physical damage, liquid damage, burn marks, power surges, tampering, or repairs by anyone else.',
      'Warranty service is a repair or replacement only. It is never a cash refund.',
    ],
  ],
  [
    'Check your product at delivery',
    ['Please check the product, its box and its accessories when you receive it, and tell us about any problem at that time.'],
  ],
  [
    'Software, licences and subscriptions',
    [
      'Software, antivirus, firewall licences, cloud subscriptions and TapCard plans cannot be returned or refunded once they are issued or activated.',
    ],
  ],
  ['Services', ['Installation, configuration, cabling and AMC charges are not refundable once the work has been done.']],
];

export default function ReturnPolicyPage() {
  return (
    <div className="bg-white">
      <Breadcrumbs items={[{ label: 'Return Policy' }]} />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        <div className="space-y-3">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">Return &amp; Refund Policy</h1>
          <p className="text-muted">
            In short: <strong className="text-ink">all sales are final. We do not accept returns and do not give refunds.</strong>{' '}
            Faulty products are handled under warranty.
          </p>
        </div>

        {sections.map(([title, points]) => (
          <section key={title} className="space-y-3">
            <h2 className="text-xl font-bold text-ink">{title}</h2>
            <ul className="list-disc pl-5 space-y-2 text-muted leading-relaxed">
              {points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>
        ))}

        <section className="p-6 rounded-xl bg-surface-soft border border-surface-line space-y-2">
          <h2 className="text-xl font-bold text-ink">Need help with a product?</h2>
          <p className="text-muted">
            Call or WhatsApp <a href="tel:+919828519299" className="text-primary font-semibold">+91 98285 19299</a>, email{' '}
            <a href="mailto:admin@rapidcorp.in" className="text-primary font-semibold">admin@rapidcorp.in</a>, or visit us at
            100ft Road, Nokha, Udaipur. Keep your invoice ready for warranty service.
          </p>
          <p className="text-sm">
            <Link href="/contact" className="text-primary font-semibold">Contact page</Link>
          </p>
        </section>
      </div>
    </div>
  );
}
