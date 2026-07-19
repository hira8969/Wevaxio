import React from "react";
import LegalLayout from "@/pages/LegalLayout";
import { BRAND } from "@/lib/wevaxio";

const H = ({ children }) => (
  <h2 className="font-display text-2xl md:text-3xl font-medium mt-10 mb-3 text-neutral-950">
    {children}
  </h2>
);

export default function Privacy() {
  return (
    <LegalLayout
      testid="privacy-page"
      title="Privacy Policy"
      updated="December 2025"
    >
      <p>
        Wevaxio (“we”, “us”, “our”) respects your privacy. This Privacy Policy
        explains how we collect, use, and safeguard information when you visit
        <span className="mx-1">wevaxio.com</span>
        or interact with us via WhatsApp, phone, or email.
      </p>

      <H>1. Information we collect</H>
      <p>
        We do not run contact forms, newsletter forms or user accounts on this
        website. When you reach out to us via WhatsApp at {BRAND.phone} or by
        calling us, you voluntarily share the contact details you choose (name,
        phone number, project brief). We may also collect basic analytics such
        as pages viewed, device type, browser and referring source through
        cookies and analytics tools.
      </p>

      <H>2. How we use information</H>
      <p>
        We use the information you share to respond to your enquiry, prepare
        proposals, deliver services, and communicate about your project. We do
        not sell your personal data.
      </p>

      <H>3. Cookies & analytics</H>
      <p>
        We may use privacy-friendly analytics tools to measure aggregated
        website performance. You can disable cookies from your browser settings
        at any time.
      </p>

      <H>4. Third-party services</H>
      <p>
        Our WhatsApp and phone communication is subject to the privacy policies
        of the respective service providers. We only rely on reputable service
        providers and do not share your data beyond what is necessary to
        deliver our services.
      </p>

      <H>5. Data retention</H>
      <p>
        We retain project-related communication only for as long as necessary
        to serve you and to meet our legal or accounting obligations.
      </p>

      <H>6. Your rights</H>
      <p>
        You may request access, correction, or deletion of your personal data
        by writing to us at {BRAND.email}. We will respond within a reasonable
        timeframe under applicable Indian data protection laws.
      </p>

      <H>7. Contact</H>
      <p>
        Questions about this policy? Reach us on WhatsApp at {BRAND.phone} or
        write to {BRAND.email}. Our studio is located at {BRAND.address}.
      </p>
    </LegalLayout>
  );
}
