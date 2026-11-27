import React from 'react';
import { SeoHead } from '@/components/common/SeoHead';
import { useSite } from '@/context/SiteContext';

export function PrivacyPage() {
  const { settings } = useSite();

  return (
    <>
      <SeoHead pageKey="privacy" />
      <section className="pt-36 pb-24">
        <div className="container-wvx max-w-3xl space-y-6">
          <div className="font-mono text-xs uppercase tracking-widest text-wvx-accent">
            Legal · Updated November 2026
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-wvx-text">
            Privacy Policy
          </h1>
          <div className="space-y-6 text-base text-wvx-secondary leading-relaxed">
            <p>
              WEVAXIO respects your privacy and safeguards all customer enquiries, product demo
              requests, newsletter subscriptions, and software plan orders with strict data
              governance.
            </p>
            <div>
              <h2 className="font-display text-xl font-semibold text-wvx-text mb-2">
                1. Information We Collect
              </h2>
              <p className="text-wvx-muted">
                When you submit a contact enquiry, request a software demo, subscribe to product
                updates, or reserve a SaaS or licensing plan, we store the contact details and
                requirements you explicitly provide in our encrypted MongoDB database.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-wvx-text mb-2">
                2. How Customer Information Is Used
              </h2>
              <p className="text-wvx-muted">
                We use submitted information strictly to coordinate product walkthroughs, prepare
                software proposals, provision subscriptions or licenses, and deliver support.
                WEVAXIO never sells or rents customer data to third parties.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-wvx-text mb-2">
                3. Security & Role-Scoped Access
              </h2>
              <p className="text-wvx-muted">
                Customer orders, demo bookings, and sales records are restricted exclusively to
                authenticated WEVAXIO administrators governed by role-based access control (RBAC).
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-wvx-text mb-2">
                4. Data Requests & Contact
              </h2>
              <p className="text-wvx-muted">
                To request access, correction, or deletion of your customer records, email{' '}
                <a href={`mailto:${settings.email}`} className="text-wvx-accent underline">
                  {settings.email}
                </a>{' '}
                or contact us at {settings.phone}. Studio address: {settings.address}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
