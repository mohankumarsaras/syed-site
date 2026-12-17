import React, { useState } from 'react';
import { 
  IconMenu, 
  IconX 
} from './Icons';

export default function AppHeader({ activeTab, onTabSelect, tabs, onRequestProposal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (idx) => {
    onTabSelect(idx);
    setMobileMenuOpen(false);
  };

  const handleOpenProposal = () => {
    if (onRequestProposal) {
      onRequestProposal();
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="flex-shrink-0 z-50 w-full bg-white border-b border-emerald-100 select-none shadow-sm">
      {/* Main Single Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
        {/* Brand Name (Text Only - No Logo) */}
        <button 
          onClick={() => handleSelect(0)} 
          className="flex flex-col text-left cursor-pointer focus:outline-none group"
        >
          <div className="text-xl sm:text-2xl font-black tracking-tight text-emerald-800 font-heading leading-tight group-hover:text-emerald-700 transition-colors">
            PMT RECYCLING
          </div>
          <div className="text-[11px] tracking-wider text-emerald-600 font-bold uppercase">
            Best e-Waste Management
          </div>
        </button>

        {/* Center Section Tabs (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 p-1.5 rounded-xl border border-slate-200">
          {tabs.map((tab, idx) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                onClick={() => onTabSelect(idx)}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'text-white bg-emerald-700 font-extrabold shadow-sm'
                    : 'text-slate-600 hover:text-emerald-800 hover:bg-white'
                }`}
              >
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Action: Clean Solid Request Estimate Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleOpenProposal}
            className="px-4 sm:px-5 py-2 sm:py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-lg text-xs uppercase tracking-wider shadow-sm transition-all cursor-pointer"
          >
            <span>Request Proposal</span>
          </button>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:text-emerald-800 hover:bg-slate-100 border border-slate-200 focus:outline-none cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <IconX className="w-5 h-5" /> : <IconMenu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-3 space-y-1.5 shadow-lg">
          <div className="text-[10px] uppercase tracking-widest text-emerald-700 font-bold mb-1 px-3">
            Navigation Menu
          </div>
          {tabs.map((tab, idx) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                onClick={() => handleSelect(idx)}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-between transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-emerald-700 text-white font-bold'
                    : 'text-slate-700 hover:bg-emerald-50 hover:text-emerald-800'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`text-[10px] font-mono ${isActive ? 'text-emerald-200' : 'text-slate-400'}`}>0{idx + 1}</span>
              </button>
            );
          })}
          
          <div className="pt-2">
            <button
              onClick={handleOpenProposal}
              className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-lg text-xs uppercase tracking-wider text-center cursor-pointer"
            >
              Request Proposal
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
