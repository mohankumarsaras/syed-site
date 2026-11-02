import React from 'react';
import { clientsData, clientLogos } from '../data/clients';
import { IconArrowRight, IconCheck } from '../components/Icons';

export default function ClientsSlide({ onNavigate, onRequestProposal }) {
  // Duplicate array once for seamless infinite marquee scroll
  const marqueeLogos = [...clientLogos, ...clientLogos];

  return (
    <div className="h-full w-full flex flex-col justify-between p-3.5 sm:p-6 lg:p-8 xl:p-10 overflow-y-auto no-scrollbar bg-slate-50 text-slate-800">
      {/* Top Header */}
      <div className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 pb-2 sm:pb-3 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200 mb-1.5 sm:mb-2">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-600"></span>
            Verified Corporate & Institutional Clients
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <h2 className="text-xl sm:text-3xl lg:text-4xl font-black text-emerald-800 font-heading tracking-tight">
              Our Clients
            </h2>
            <div className="h-2 w-10 sm:w-14 bg-emerald-600 rounded-full hidden sm:block"></div>
            <div className="text-emerald-800 hidden xs:flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-lg text-[11px] sm:text-xs font-semibold">
              <span>Sustainable Recycling Partners</span>
            </div>
          </div>
        </div>

        {/* Right CTA */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={() => onRequestProposal ? onRequestProposal() : onNavigate('home')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 sm:py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-sm transition-all cursor-pointer"
          >
            <span>Partner With PMT</span>
            <IconArrowRight className="w-3.5 h-3.5 text-white" />
          </button>
        </div>
      </div>

      {/* Even-Sized Animated Scrolling Logo Showcase */}
      <div className="max-w-7xl mx-auto w-full my-3 sm:my-4">
        <div className="glass-card rounded-2xl p-3 sm:p-4 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2.5 px-1">
            <div className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
              <span>Client Organizations & Brand Trust</span>
            </div>
            <div className="text-[11px] text-slate-500 hidden sm:block font-medium">
              Continuous Secondary E-Waste Recycling Operations
            </div>
          </div>

          {/* Marquee viewport with glassy fade edges */}
          <div className="relative overflow-hidden w-full py-1">
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-10 sm:w-20 bg-gradient-to-r from-white via-white/80 to-transparent z-10"></div>
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 sm:w-20 bg-gradient-to-l from-white via-white/80 to-transparent z-10"></div>

            <div className="animate-marquee items-center gap-4 sm:gap-6">
              {marqueeLogos.map((item, index) => (
                <div
                  key={`${item.name}-${index}`}
                  className="flex-shrink-0 w-32 sm:w-40 h-16 sm:h-20 bg-white hover:bg-emerald-50/70 rounded-xl border border-slate-200/90 hover:border-emerald-400 p-2.5 flex items-center justify-center shadow-xs hover:shadow-md transition-all duration-300 group hover:-translate-y-0.5"
                  title={item.name}
                >
                  <img
                    src={item.logo}
                    alt={`${item.name} logo`}
                    className="max-h-full max-w-full object-contain filter group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Clients Grid (21 Verified Accounts matching provided sheet) */}
      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto w-full flex-1 my-auto py-1 sm:py-2">
        <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-2 sm:gap-2.5 lg:gap-3">
          {clientsData.map((client) => {
            const isHighlighted = client.id === 23;
            return (
              <div
                key={client.id}
                className={`flex items-center gap-2.5 sm:gap-3.5 px-3 sm:px-4 py-2.5 rounded-xl border transition-all duration-200 group hover:-translate-y-0.5 ${
                  isHighlighted
                    ? 'glass-emerald border-emerald-400/80 shadow-sm'
                    : 'glass-card hover:bg-emerald-50/50 border-slate-200/80 hover:border-emerald-300 shadow-xs hover:shadow-md'
                }`}
              >
                {/* Number Badge */}
                <div
                  className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center font-bold text-[11px] sm:text-xs flex-shrink-0 transition-transform group-hover:scale-110 ${
                    isHighlighted
                      ? 'bg-emerald-700 text-white font-extrabold ring-2 ring-emerald-400/50 shadow-xs'
                      : 'bg-emerald-700 text-white group-hover:bg-emerald-800 shadow-xs'
                  }`}
                >
                  {client.id}
                </div>

                {/* Client Logo thumbnail if available */}
                {client.logo ? (
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-white border border-slate-200/90 p-1 flex items-center justify-center flex-shrink-0 shadow-xs group-hover:border-emerald-300 transition-colors">
                    <img
                      src={client.logo}
                      alt={client.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                ) : (
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-800 font-bold text-[11px] flex-shrink-0 shadow-xs">
                    {client.name.charAt(0)}
                  </div>
                )}

                {/* Client Details */}
                <div className="flex-1 min-w-0">
                  <span
                    className={`text-xs sm:text-sm lg:text-base font-bold tracking-tight truncate font-heading block transition-colors ${
                      isHighlighted
                        ? 'text-emerald-950'
                        : 'text-slate-900 group-hover:text-emerald-900'
                    }`}
                  >
                    {client.name}
                  </span>
                  <span className="text-[10px] sm:text-[11px] text-slate-500 font-medium block truncate">
                    {client.category}
                  </span>
                </div>

                {/* Verified Check */}
                <div className="opacity-40 sm:opacity-50 group-hover:opacity-100 transition-opacity flex-shrink-0">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-emerald-100/70 border border-emerald-200 flex items-center justify-center text-emerald-700 shadow-xs">
                    <IconCheck className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Footer Banner */}
      <div className="max-w-7xl mx-auto w-full pt-2.5 sm:pt-3 border-t border-slate-200 mt-auto">
        <div className="rounded-xl bg-emerald-700 p-3 sm:p-4 text-white shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 sm:gap-4">
          <div className="flex flex-col">
            <div className="text-base sm:text-lg lg:text-xl font-black tracking-wider uppercase font-heading text-white">
              PMT RECYCLING
            </div>
            <div className="text-[11px] sm:text-xs font-semibold text-emerald-100 tracking-wide">
              — Best e-Waste
            </div>
          </div>

          <div className="text-left sm:text-right text-xs sm:text-sm font-bold tracking-tight text-white max-w-md">
            Committed to Sustainable E-Waste Management Solutions
          </div>
        </div>
      </div>
    </div>
  );
}
