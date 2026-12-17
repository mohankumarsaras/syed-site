import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { IconX, IconShield } from './Icons';

export default function PrivacyPolicyModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      {/* Backdrop click to close */}
      <div className="absolute inset-0" onClick={onClose}></div>

      {/* Modal Dialog Container */}
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto no-scrollbar bg-white rounded-2xl border border-slate-200 shadow-2xl z-10 p-5 sm:p-7 lg:p-8 text-slate-700">
        {/* Header Bar */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-200 mb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200 mb-1.5">
              <IconShield className="w-3.5 h-3.5 text-emerald-700" />
              <span>Legal & Data Protection</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 font-heading">
              Privacy Policy
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {siteConfig.companyName} ({siteConfig.tradeName} — {siteConfig.constitutionOfBusiness})
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Close Privacy Policy"
          >
            <IconX className="w-5 h-5" />
          </button>
        </div>

        {/* Policy Content */}
        <div className="space-y-5 text-xs sm:text-sm leading-relaxed">
          <section className="space-y-1.5">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 font-heading">
              1. Introduction
            </h3>
            <p>
              <strong>{siteConfig.companyName}</strong>, operated under the registered trade name{' '}
              <strong>{siteConfig.tradeName}</strong> ({siteConfig.constitutionOfBusiness}), is committed to protecting
              the privacy and personal information of our clients, business partners, and website visitors. This Privacy
              Policy explains how we collect, use, and safeguard your data when you visit{' '}
              <span className="text-emerald-700 font-medium">https://pmtrecycling.com</span>, request equipment
              proposals, or subscribe to our newsletter.
            </p>
          </section>

          <section className="space-y-1.5">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 font-heading">
              2. Information We Collect
            </h3>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              <li>
                <strong>Newsletter Subscriptions:</strong> When you subscribe to our newsletter, we collect your First
                Name, Last Name, Business Email Address, and explicit marketing consent.
              </li>
              <li>
                <strong>Equipment &amp; Proposal Inquiries:</strong> When you submit a proposal request, we collect your
                contact name, mobile/WhatsApp number, corporate email, company name, and machinery requirements.
              </li>
              <li>
                <strong>Security &amp; Anti-Spam Verification:</strong> We use Cloudflare Turnstile CAPTCHA to protect our
                forms from automated abuse and spam.
              </li>
            </ul>
          </section>

          <section className="space-y-1.5">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 font-heading">
              3. Double Opt-In &amp; Marketing Communications
            </h3>
            <p>
              Our newsletter uses a <strong>Double Opt-in</strong> process managed via <strong>Brevo</strong>. After
              submitting the subscription form, you will receive a confirmation email. You will only be added to our
              active mailing list after clicking the confirmation link in that email. We do not send marketing emails
              without your explicit consent.
            </p>
            <p>
              You may withdraw your consent and unsubscribe at any time by clicking the{' '}
              <strong>Unsubscribe</strong> link included at the bottom of every newsletter email, or by contacting us
              directly at{' '}
              <a href={`mailto:${siteConfig.contact.email}`} className="text-emerald-700 underline font-medium">
                {siteConfig.contact.email}
              </a>.
            </p>
          </section>

          <section className="space-y-1.5">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 font-heading">
              4. How We Use &amp; Share Your Data
            </h3>
            <p>
              We use your information strictly to deliver requested industrial e-waste machinery quotations, provide
              technical consultation, and send industry updates or company announcements if you have opted in. We never
              sell, rent, or trade your personal or business contact details to third parties.
            </p>
            <p className="text-slate-600">
              Data processing relies on trusted service providers: <strong>Brevo</strong> (for Double Opt-in newsletter
              management), <strong>Cloudflare Turnstile</strong> (for bot protection), and <strong>Web3Forms</strong>{' '}
              (for routing commercial proposal inquiries).
            </p>
          </section>

          <section className="space-y-1.5">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 font-heading">
              5. Contact &amp; Data Rights
            </h3>
            <p>
              To request access to, correction of, or deletion of your personal data, please contact our Managing
              Director, <strong>{siteConfig.director?.name || 'Prabhu Madesh'}</strong>, at:
            </p>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
              <div>
                <strong>Entity:</strong> {siteConfig.companyName} ({siteConfig.tradeName})
              </div>
              <div>
                <strong>Principal Place of Business:</strong> {siteConfig.contact.address.fullAddress}
              </div>
              <div>
                <strong>Email:</strong>{' '}
                <a href={`mailto:${siteConfig.contact.email}`} className="text-emerald-700 underline font-medium">
                  {siteConfig.contact.email}
                </a>
              </div>
              <div>
                <strong>Phone:</strong> {siteConfig.contact.phone}
              </div>
            </div>
          </section>
        </div>

        {/* Footer Action */}
        <div className="mt-6 pt-4 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
