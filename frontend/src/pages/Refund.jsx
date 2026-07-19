import React from "react";
import LegalLayout from "@/pages/LegalLayout";
import { BRAND } from "@/lib/wevaxio";

const H = ({ children }) => (
  <h2 className="font-display text-2xl md:text-3xl font-medium mt-10 mb-3 text-neutral-950">
    {children}
  </h2>
);

export default function Refund() {
  return (
    <LegalLayout
      testid="refund-page"
      title="Refund Policy"
      updated="December 2025"
    >
      <p>
        Wevaxio is a services business. Every engagement is customised to the
        client’s scope and requirements. This refund policy explains how we
        handle advances, milestones and cancellations.
      </p>

      <H>1. Advance & milestone payments</H>
      <p>
        Most projects begin with an advance payment (typically 30–50%) and are
        billed against milestone-based deliverables. Advances are treated as a
        commitment fee that reserves our team’s time.
      </p>

      <H>2. Refund eligibility</H>
      <p>
        Refunds are considered on a case-by-case basis. Once work has been
        started on a milestone (research, discovery, design or development),
        the effort spent is non-refundable. If a project is cancelled before
        any work begins, the advance is refundable after deducting applicable
        transaction charges.
      </p>

      <H>3. Non-refundable items</H>
      <ul className="list-disc pl-6 space-y-2 marker:text-[#FF5100]">
        <li>Completed & approved deliverables.</li>
        <li>
          Third-party costs incurred on the client’s behalf (domain, hosting,
          plugins, stock assets, ad spend, licences).
        </li>
        <li>Monthly retainer services already rendered.</li>
        <li>Rush-work or expedited-delivery projects.</li>
      </ul>

      <H>4. Requesting a refund</H>
      <p>
        To request a refund, please reach us on WhatsApp at {BRAND.phone} or
        email {BRAND.email} with your project reference and a short reason. We
        will respond within 3–5 working days with an assessment.
      </p>

      <H>5. Processing</H>
      <p>
        Approved refunds are processed within 7–14 working days to the original
        payment method, net of any applicable transaction charges and
        third-party costs.
      </p>

      <H>6. Changes & disputes</H>
      <p>
        Where possible, we prefer to resolve concerns collaboratively — adjusting
        scope, adding revisions, or reallocating effort — before considering a
        refund. Any disputes are governed by the laws of India, with exclusive
        jurisdiction in the courts of Bhubaneswar, Odisha.
      </p>
    </LegalLayout>
  );
}
