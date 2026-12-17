import React, { useState } from 'react';
import { industriesData } from '../data/industries';
import { IconChevronLeft, IconChevronRight, IconArrowRight } from '../components/Icons';

export default function ApplicationsSlide({ onSelectQuote }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const currentIndustry = industriesData[activeIndex] || industriesData[0];

  const handlePrev = () => {
    setActiveIndex(prev => (prev > 0 ? prev - 1 : industriesData.length - 1));
  };

  const handleNext = () => {
    setActiveIndex(prev => (prev < industriesData.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className="h-full w-full flex flex-col justify-between p-3.5 sm:p-6 lg:p-8 xl:p-12 overflow-y-auto no-scrollbar bg-slate-50 text-slate-800">
      {/* Slide Top Bar */}
      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200 mb-1">
            Circular Economy Recovery Streams
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 font-heading">
            E-Waste Recycling & Scrap Metal Recovery Applications
          </h2>
        </div>

        {/* Industry Switcher Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1 no-scrollbar">
          {industriesData.map((ind, idx) => (
            <button
              key={ind.id}
              onClick={() => setActiveIndex(idx)}
              className={`px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                idx === activeIndex
                  ? 'bg-emerald-700 text-white font-extrabold shadow-xs'
                  : 'bg-white text-slate-700 hover:text-emerald-800 border border-slate-200'
              }`}
            >
              {ind.name.split('&')[0].trim()}
            </button>
          ))}
        </div>
      </div>

      {/* Main Interactive Industry Layout */}
      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto w-full my-auto py-2 sm:py-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center shadow-sm">
          {/* Left Column: Visual Industry Media & Overview (5 cols) */}
          <div className="lg:col-span-5 space-y-3">
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 border border-slate-200 relative group">
              <img
                src={currentIndustry.image}
                alt={currentIndustry.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = "/images/industries/industry-mining.svg";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent"></div>
              
              <div className="absolute top-2.5 sm:top-3 left-2.5 sm:left-3 bg-white/95 px-2.5 py-1 rounded-md text-[10px] font-bold text-emerald-800 uppercase tracking-wider border border-emerald-100 shadow-xs">
                Recovery Stream 0{activeIndex + 1}
              </div>

              {/* Prev / Next controls */}
              <div className="absolute bottom-2.5 sm:bottom-3 right-2.5 sm:right-3 flex items-center gap-1.5">
                <button
                  onClick={handlePrev}
                  aria-label="Previous stream"
                  className="p-1.5 sm:p-2 rounded-lg bg-white/95 hover:bg-white text-slate-800 border border-slate-200 shadow-xs cursor-pointer transition-colors"
                >
                  <IconChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next stream"
                  className="p-1.5 sm:p-2 rounded-lg bg-white/95 hover:bg-white text-slate-800 border border-slate-200 shadow-xs cursor-pointer transition-colors"
                >
                  <IconChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {currentIndustry.shortDescription}
            </p>
          </div>

          {/* Right Column: Typical Scrap Materials, Flowsheet & Recommended Units (7 cols) */}
          <div className="lg:col-span-7 space-y-3.5 sm:space-y-4">
            <div>
              <div className="text-[11px] sm:text-xs text-emerald-700 font-bold uppercase tracking-wider mb-1">
                Material Separation Flowsheet
              </div>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 font-heading">
                {currentIndustry.name}
              </h3>
            </div>

            {/* Typical Feedstock scrap */}
            <div className="p-3 sm:p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="text-[10px] sm:text-[11px] text-slate-500 font-bold uppercase tracking-wider">Feedstock Waste Input</div>
              <div className="flex flex-wrap gap-1.5">
                {currentIndustry.typicalMaterials?.map((mat, idx) => (
                  <span key={idx} className="px-2.5 sm:px-3 py-1 rounded-lg bg-white text-emerald-800 border border-emerald-200 text-[11px] sm:text-xs font-semibold shadow-xs">
                    {mat}
                  </span>
                ))}
              </div>
            </div>

            {/* Recovery Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
              <div className="p-3 sm:p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">End Products Output</div>
                <div className="text-xs sm:text-sm text-slate-800 font-medium mt-1">
                  High-purity secondary metals, clean copper pellets, separated plastic flakes
                </div>
              </div>
              <div className="p-3 sm:p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Environmental Impact</div>
                <div className="text-xs sm:text-sm text-emerald-700 font-medium mt-1">
                  100% Dry Physical Separation, zero chemical wash, zero toxic emissions
                </div>
              </div>
            </div>

            {/* Action Quote */}
            <div className="pt-2">
              <button
                onClick={() => onSelectQuote(currentIndustry.name)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-sm transition-all cursor-pointer"
              >
                <span>Request Plant Layout for {currentIndustry.name.split('&')[0].trim()}</span>
                <IconArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
