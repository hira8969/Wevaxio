import React from "react";
import LegalLayout from "@/pages/LegalLayout";
import { BRAND } from "@/lib/wevaxio";

const H = ({ children }) => (
  <h2 className="font-display text-2xl md:text-3xl font-medium mt-10 mb-3 text-neutral-950">
    {children}
  </h2>
);

export default function Terms() {
  return (
    <LegalLayout
      testid="terms-page"
      title="Terms & Conditions"
      updated="December 2025"
    >
      <p>
        These Terms & Conditions govern your use of the Wevaxio website and any
        services engaged from Wevaxio. By using this website, you agree to
        these terms.
      </p>

      <H>1. Services</H>
      <p>
        Wevaxio provides digital and creative services including website
        development, mobile app development, branding, packaging design, SEO,
        digital marketing, social media management, UI/UX design, graphic
        design, copywriting and e-commerce solutions. Specific scope, timeline,
        deliverables and fees are agreed in a separate written proposal or
        engagement letter.
      </p>

      <H>2. Website content</H>
      <p>
        All content on this website — text, graphics, logos, illustrations,
        icons and images — is the property of Wevaxio or its licensors and is
        protected by applicable Indian and international intellectual property
        laws. You may not reproduce, redistribute or modify any content without
        our prior written consent.
      </p>

      <H>3. Portfolio & case studies</H>
      <p>
        Portfolio items shown on this website may include representative or
        illustrative concepts. Real client work is added with permission.
        Trademarks, brand names and logos of third parties, if referenced,
        remain the property of their respective owners.
      </p>

      <H>4. Engagement terms</H>
      <p>
        Once a proposal is accepted, we begin work according to the agreed
        milestones. Client feedback and approvals are expected within
        reasonable timeframes to maintain the project schedule. Delays outside
        our control may extend timelines proportionally.
      </p>

      <H>5. Intellectual property in deliverables</H>
      <p>
        On full payment of invoices, ownership of the final approved
        deliverables (excluding third-party assets, fonts, stock imagery and
        underlying tools) is transferred to the client. Wevaxio retains the
        right to display the work in its portfolio unless otherwise agreed in
        writing.
      </p>

      <H>6. Limitation of liability</H>
      <p>
        Wevaxio shall not be liable for indirect, incidental, or consequential
        damages arising from the use of this website or engagement of our
        services, to the maximum extent permitted by law.
      </p>

      <H>7. Governing law</H>
      <p>
        These terms are governed by the laws of India. Any disputes shall be
        subject to the exclusive jurisdiction of the courts in Bhubaneswar,
        Odisha.
      </p>

      <H>8. Contact</H>
      <p>
        For any queries about these terms, reach us on WhatsApp at {BRAND.phone}
        or write to {BRAND.email}.
      </p>
    </LegalLayout>
  );
}
