import React from 'react';
import QuoteForm from '../components/QuoteForm';
import { siteConfig } from '../config/siteConfig';
import { 
  IconMapPin, 
  IconMail, 
  IconPhone, 
  IconClock,
  IconCheck
} from '../components/Icons';

export default function ContactSlide({ initialMaterial = "" }) {
  return (
    <div className="h-full w-full flex flex-col justify-between p-3.5 sm:p-6 lg:p-8 xl:p-12 overflow-y-auto no-scrollbar bg-slate-50 text-slate-800">
      {/* Top Header */}
      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200 mb-1">
            Commercial Project Sales & Quotations
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 font-heading">
            Request an Industrial Equipment Proposal
          </h2>
        </div>

        <div className="text-xs text-emerald-800 bg-white px-3.5 py-1 rounded-full border border-emerald-200 font-semibold shadow-xs">
          Direct Sales Desk & Technical Proposals
        </div>
      </div>

      {/* Main Grid: Commercial Procurement Guidance + Interactive Form */}
      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto w-full my-auto py-2 sm:py-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
          {/* Left Column: Commercial Inquiry Information (5 cols) */}
          <div className="lg:col-span-5 space-y-3 sm:space-y-3.5">
            {/* Procurement Assurance Card */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2.5">
              <span className="text-[10px] sm:text-[11px] text-emerald-800 uppercase font-bold tracking-wider block">
                Turnkey Procurement Guarantee
              </span>
              <div className="text-sm sm:text-base font-bold text-slate-900 font-heading">
                Factory-Direct Commercial Dispatch
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Receive customized machinery throughput calculations, technical CAD plant layouts, electric power consumption sheets, and comprehensive quotation proposals.
              </p>
              
              <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-2 text-[11px] text-slate-700">
                <div className="flex items-center gap-1.5">
                  <IconCheck className="w-3.5 h-3.5 text-emerald-700 flex-shrink-0" />
                  <span>24-Hour SLA Quote</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <IconCheck className="w-3.5 h-3.5 text-emerald-700 flex-shrink-0" />
                  <span>Turnkey Commissioning</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <IconCheck className="w-3.5 h-3.5 text-emerald-700 flex-shrink-0" />
                  <span>Factory Warranty</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <IconCheck className="w-3.5 h-3.5 text-emerald-700 flex-shrink-0" />
                  <span>Trial Testing Support</span>
                </div>
              </div>
            </div>

            {/* Official Business Communication Desk */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 space-y-3 text-xs shadow-sm">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center flex-shrink-0">
                  <IconMapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Engineering Facility & Plant Works</div>
                  <div className="text-slate-600 text-[11px] mt-0.5 leading-relaxed">
                    {siteConfig.contact.address.plotNo}, {siteConfig.contact.address.city}, {siteConfig.contact.address.country}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center flex-shrink-0">
                  <IconMail className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Project Sales Directorate</div>
                  <a href={`mailto:${siteConfig.contact.email}`} className="text-emerald-700 hover:text-emerald-900 hover:underline text-[11px] block font-medium">
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center flex-shrink-0">
                  <IconPhone className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Direct Sales & WhatsApp Line</div>
                  <a href={`tel:${siteConfig.contact.phone.replace(/[^0-9+]/g, '')}`} className="text-emerald-800 font-bold text-[11px] block">
                    {siteConfig.contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center flex-shrink-0">
                  <IconClock className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Commercial Consultation Schedule</div>
                  <div className="text-slate-600 text-[11px]">
                    {siteConfig.contact.businessHours}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Quote Form (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 lg:p-7 shadow-sm">
            <QuoteForm initialMaterial={initialMaterial} />
          </div>
        </div>
      </div>
    </div>
  );
}
