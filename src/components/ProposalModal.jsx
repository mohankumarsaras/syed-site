import React from 'react';
import QuoteForm from '../components/QuoteForm';
import { siteConfig } from '../config/siteConfig';
import { 
  IconMapPin, 
  IconMail, 
  IconPhone, 
  IconClock,
  IconCheck,
  IconX
} from '../components/Icons';

export default function ProposalModal({ isOpen, onClose, initialMaterial = "" }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      {/* Backdrop click to close */}
      <div className="absolute inset-0" onClick={onClose}></div>

      {/* Modal Dialog Container */}
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto no-scrollbar bg-white rounded-2xl border border-slate-200 shadow-2xl z-10 p-4 sm:p-6 lg:p-8">
        {/* Header Bar */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-200 mb-4 sm:mb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200 mb-1">
              Direct Commercial Proposal
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 font-heading">
              Request Machinery Quote & Plant Proposal
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              PMT Recycling • Committed to Sustainable E-Waste Management Solutions
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Close Proposal Form"
          >
            <IconX className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Grid: Form + Commercial Desk Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Form (7 cols) */}
          <div className="lg:col-span-7 bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200">
            <QuoteForm initialMaterial={initialMaterial} />
          </div>

          {/* Right Column: Commercial Assurance & Contact Info (5 cols) */}
          <div className="lg:col-span-5 space-y-3.5">
            <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50/60 border border-emerald-100 space-y-2.5">
              <span className="text-[10px] sm:text-[11px] text-emerald-800 uppercase font-bold tracking-wider block">
                Turnkey Procurement Guarantee
              </span>
              <div className="text-sm font-bold text-slate-900 font-heading">
                Factory-Direct Commercial Dispatch
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Receive customized machinery throughput calculations, CAD plant flowsheet layouts, power specs, and formal pricing.
              </p>
              
              <div className="pt-2 border-t border-emerald-200/60 grid grid-cols-2 gap-2 text-[11px] text-slate-700">
                <div className="flex items-center gap-1.5">
                  <IconCheck className="w-3.5 h-3.5 text-emerald-700 flex-shrink-0" />
                  <span>24-Hour SLA Quote</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <IconCheck className="w-3.5 h-3.5 text-emerald-700 flex-shrink-0" />
                  <span>Turnkey Setup</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <IconCheck className="w-3.5 h-3.5 text-emerald-700 flex-shrink-0" />
                  <span>Factory Warranty</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <IconCheck className="w-3.5 h-3.5 text-emerald-700 flex-shrink-0" />
                  <span>Sample Testing</span>
                </div>
              </div>
            </div>

            {/* Direct Plant & Communication Info */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 space-y-3 text-xs shadow-xs">
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center flex-shrink-0">
                  <IconMapPin className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Principal Place of Business</div>
                  <div className="text-[10px] text-emerald-800 font-semibold uppercase tracking-wider mt-0.5">
                    {siteConfig.tradeName} ({siteConfig.constitutionOfBusiness})
                  </div>
                  <div className="text-slate-600 text-[11px] mt-1 leading-relaxed">
                    {siteConfig.contact.address.fullAddress}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center flex-shrink-0">
                  <IconMail className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Project Sales Directorate</div>
                  <a href={`mailto:${siteConfig.contact.email}`} className="text-emerald-700 hover:text-emerald-900 hover:underline text-[11px] block font-medium">
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center flex-shrink-0">
                  <IconPhone className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Sales & WhatsApp Desk</div>
                  <a href={`tel:${siteConfig.contact.phone.replace(/[^0-9+]/g, '')}`} className="text-emerald-800 font-bold text-[11px] block">
                    {siteConfig.contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center flex-shrink-0">
                  <IconClock className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Consultation Schedule</div>
                  <div className="text-slate-600 text-[11px]">
                    {siteConfig.contact.businessHours}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

