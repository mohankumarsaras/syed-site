import React from 'react';
import { siteConfig } from '../config/siteConfig';

export default function SwipeDock({ activeIndex, totalSlides, onSlideSelect, onOpenPrivacyPolicy }) {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 w-full bg-white/95 backdrop-blur-md border-t border-slate-200 select-none py-2 px-3 sm:px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <span>© {new Date().getFullYear()}</span>
          <strong className="text-emerald-700 font-bold">{siteConfig.companyName}</strong>
          <span className="hidden sm:inline text-slate-400">— Sustainable E-Waste Management</span>
          <span className="text-slate-300">•</span>
          <button
            type="button"
            onClick={() => onOpenPrivacyPolicy && onOpenPrivacyPolicy()}
            className="text-slate-500 hover:text-emerald-700 underline font-medium cursor-pointer"
          >
            Privacy Policy
          </button>
        </div>

        {/* Slide indicators with pulse / swipe cue */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {Array.from({ length: totalSlides }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => onSlideSelect && onSlideSelect(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex
                  ? 'w-6 sm:w-8 bg-emerald-700'
                  : 'w-2 sm:w-2.5 bg-slate-300 hover:bg-slate-400'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </footer>
  );
}
