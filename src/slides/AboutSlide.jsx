import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { 
  IconShield, 
  IconWrench, 
  IconCheck, 
  IconFactory, 
  IconArrowRight 
} from '../components/Icons';

export default function AboutSlide({ onNavigate, onRequestProposal }) {
  const director = siteConfig.director || siteConfig.owner;

  return (
    <div className="h-full w-full flex flex-col justify-between p-3.5 sm:p-6 lg:p-8 xl:p-12 overflow-y-auto no-scrollbar bg-slate-50 text-slate-800">
      {/* Top Header */}
      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200 mb-1">
            Corporate Profile & Plant Works
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 font-heading">
            Engineering Excellence in E-Waste & Secondary Resource Recovery
          </h2>
        </div>

        <button
          onClick={() => onRequestProposal ? onRequestProposal() : onNavigate('home')}
          className="inline-flex items-center gap-1.5 text-xs text-emerald-800 hover:text-emerald-900 font-bold uppercase tracking-wider cursor-pointer"
        >
          <span>Request Technical Consultation</span>
          <IconArrowRight className="w-3.5 h-3.5 text-emerald-800" />
        </button>
      </div>

      {/* Main Grid: Leadership Showcase + Technical Workshop Competencies */}
      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto w-full my-auto py-2 sm:py-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-stretch">
          {/* Left Column: Managing Director Profile Card (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-white p-5 sm:p-6 lg:p-7 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-5 text-center sm:text-left">
              {director.image ? (
                <div className="w-36 h-36 sm:w-40 sm:h-40 md:w-44 md:h-44 rounded-3xl overflow-hidden flex-shrink-0 shadow-lg">
                  <img
                    src={director.image}
                    alt={director.name}
                    className="w-full h-full object-cover object-top rounded-3xl transition-transform hover:scale-105 duration-300"
                  />
                </div>
              ) : null}
              <div className="space-y-1 sm:pt-2">
                <span className="text-[10px] sm:text-[11px] text-emerald-800 font-bold uppercase tracking-wider block">
                  Corporate Leadership
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading">
                  {director.name}
                </h3>
                <p className="text-xs sm:text-sm text-emerald-700 font-bold">
                  {director.title}
                </p>
                <p className="text-xs text-slate-500 font-medium">
                  {siteConfig.companyName}
                </p>
              </div>
            </div>

            <div className="p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed italic">
              "{director.bio}"
            </div>

            {/* Core Operational Principles */}
            <div className="space-y-2 sm:space-y-2.5 text-xs text-slate-700">
              <div className="flex items-center gap-2.5">
                <IconShield className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                <span>Zero-Chemical Dry Separation (100% Eco-Friendly Recycling)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <IconFactory className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                <span>Heavy-Duty Shredder Rotor Precision Forging Bays</span>
              </div>
              <div className="flex items-center gap-2.5">
                <IconWrench className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                <span>Alloy Tooling & Rapid Replacement Shredder Blades</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-1">
              <span className="text-slate-500">Principal Place of Business:</span>
              <span className="font-bold text-slate-900">{siteConfig.contact.address.city}, {siteConfig.contact.address.stateRegion}</span>
            </div>
            <div className="text-[11px] text-slate-500 leading-snug">
              Registered as <strong className="text-slate-700">{siteConfig.tradeName}</strong> ({siteConfig.constitutionOfBusiness})
            </div>
          </div>

          {/* Right Column: 4 Advanced Engineering Workshop Pillars (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 space-y-2 shadow-xs hover:border-emerald-300 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center">
                <IconFactory className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-slate-900 font-heading">
                High-Torque Dual Shaft Fabrication
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Precision CNC hex-shaft machining engineered for high shear resistance when crushing server housings, computers, and complex alloys.
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 space-y-2 shadow-xs hover:border-emerald-300 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center">
                <IconWrench className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-slate-900 font-heading">
                Electrostatic Separator Assembly
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                High-voltage corona electrostatic sorting units manufactured to separate 0.05 mm pulverized copper from circuit board epoxy powder.
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 space-y-2 shadow-xs hover:border-emerald-300 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center">
                <IconShield className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-slate-900 font-heading">
                Hydraulic Baler Engineering
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                High-tonnage compaction hydraulic rams and Hardox 500 lined chambers designed for high-density automotive and scrap cube baling.
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 space-y-2 shadow-xs hover:border-emerald-300 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center">
                <IconCheck className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-slate-900 font-heading">
                Air Emission & Pulse Filtration Testing
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Integrated pulse-jet negative-pressure cyclone dust collector verification to guarantee zero micro-dust escape in recycling workshops.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
