import React from 'react';
import { siteConfig } from '../config/siteConfig';
import NewsletterForm from '../components/NewsletterForm';
import { 
  IconArrowRight, 
  IconShield, 
  IconCog, 
  IconCheckCircle 
} from '../components/Icons';

export default function HomeSlide({ onNavigate, onRequestProposal, onOpenPrivacyPolicy }) {
  return (
    <div className="h-full w-full flex flex-col justify-between p-3.5 sm:p-6 lg:p-8 xl:p-12 overflow-y-auto no-scrollbar bg-slate-50 text-slate-800">
      {/* Top Banner Row */}
      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 sm:gap-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200">
          <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
          <span>PMT RECYCLING — Best e-Waste Management Solutions</span>
        </div>

        <div className="hidden md:flex items-center gap-2 text-xs text-emerald-800 bg-white px-3.5 py-1 rounded-full border border-emerald-200 shadow-xs font-semibold">
          <span>Sustainable Circular Economy</span>
        </div>
      </div>

      {/* Main Hero Showcase */}
      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-12 items-center my-auto py-2 sm:py-6">
        {/* Left Column: Vision & Action (7 cols) */}
        <div className="lg:col-span-7 space-y-4 sm:space-y-6">
          <div className="space-y-2.5 sm:space-y-4">
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-black tracking-tight text-slate-900 leading-tight font-heading">
              Committed to Sustainable <br className="hidden sm:block" />
              <span className="text-emerald-700">
                E-Waste Management Solutions.
              </span>
            </h1>
            <p className="text-xs sm:text-sm md:text-base text-slate-600 max-w-2xl leading-relaxed">
              PMT Recycling delivers turnkey industrial dual-shaft shredders, PCB copper & precious metal recovery systems, eddy current non-ferrous separators, and scrap balers engineered for circular sustainability.
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1 sm:pt-2">
            <button
              onClick={() => onNavigate('clients')}
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider rounded-lg shadow-sm transition-all cursor-pointer"
            >
              <span>View Our Clients (21+ Accounts)</span>
              <IconArrowRight className="w-4 h-4 text-white" />
            </button>

            <button
              onClick={() => onRequestProposal ? onRequestProposal() : onNavigate('machinery')}
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs sm:text-sm uppercase tracking-wider rounded-lg border border-slate-300 transition-colors cursor-pointer"
            >
              <span>Request Equipment Proposal</span>
              <IconArrowRight className="w-4 h-4 text-emerald-700" />
            </button>
          </div>

          {/* Core Trust Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 pt-1 sm:pt-2">
            <div className="p-3 sm:p-3.5 rounded-2xl glass-card hover:bg-emerald-50/50 shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
              <IconShield className="w-4 h-4 text-emerald-700 mb-1" />
              <div className="text-xs sm:text-sm font-bold text-slate-900">99% Metal Purity</div>
              <div className="text-[10px] sm:text-[11px] text-slate-500">Dry electrostatic recovery</div>
            </div>
            <div className="p-3 sm:p-3.5 rounded-2xl glass-card hover:bg-emerald-50/50 shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
              <IconCog className="w-4 h-4 text-emerald-700 mb-1" />
              <div className="text-xs sm:text-sm font-bold text-slate-900">Heavy Shredding</div>
              <div className="text-[10px] sm:text-[11px] text-slate-500">PCB, cables & car scrap</div>
            </div>
            <div className="p-3 sm:p-3.5 rounded-2xl glass-card hover:bg-emerald-50/50 shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
              <IconCheckCircle className="w-4 h-4 text-emerald-700 mb-1" />
              <div className="text-xs sm:text-sm font-bold text-slate-900">Turnkey Projects</div>
              <div className="text-[10px] sm:text-[11px] text-slate-500">Direct equipment & setup</div>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Machinery Display Card (5 cols) */}
        <div className="lg:col-span-5 relative mt-4 lg:mt-0">
          <div className="rounded-3xl overflow-hidden glass-card p-2 sm:p-2.5 shadow-xl hover:shadow-2xl transition-all duration-300">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 relative group">
              <img
                src="/images/hero/ewaste-hero.jpg"
                alt="PMT Recycling Automated E-Waste Plant Facility"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
              
              {/* Overlay Badge */}
              <div className="absolute bottom-2.5 sm:bottom-3 left-2.5 sm:left-3 right-2.5 sm:right-3 p-2.5 sm:p-3 rounded-2xl glass-card border border-white/60 shadow-lg flex items-center justify-between">
                <div>
                  <div className="text-xs sm:text-sm font-bold text-emerald-900 font-heading">
                    {siteConfig.companyName}
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-emerald-700 font-medium">
                    Best e-Waste Management Solutions
                  </div>
                </div>
                <button
                  onClick={() => onNavigate('about')}
                  className="text-[10px] sm:text-[11px] text-emerald-700 hover:text-emerald-900 font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                >
                  <span>About PMT</span>
                  <IconArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Mission / Clients Bar */}
      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto w-full pt-2 space-y-4">
        <div className="p-3 sm:p-3.5 rounded-xl bg-white border border-emerald-100 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 sm:gap-3 text-xs">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-600 flex-shrink-0"></div>
            <p className="text-slate-600 text-[11px] sm:text-xs">
              Trusted corporate recycling partner for <strong className="text-slate-900">Tata Motors, ICICI Bank, Income Tax Department, Informatica, Eli Lilly</strong> & 16+ organizations.
            </p>
          </div>
          <button
            onClick={() => onNavigate('clients')}
            className="flex-shrink-0 font-bold text-emerald-700 hover:text-emerald-900 text-[11px] uppercase tracking-wider flex items-center gap-1 cursor-pointer"
          >
            <span>Explore All Clients</span>
            <IconArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Brevo Double Opt-in Newsletter Section */}
        <NewsletterForm onOpenPrivacyPolicy={onOpenPrivacyPolicy} />
      </div>
    </div>
  );
}
