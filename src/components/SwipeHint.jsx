import React, { useEffect, useState } from 'react';

export default function SwipeHint({ onDismiss }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Automatically hide after 6 seconds
    const timer = setTimeout(() => {
      setVisible(false);
      if (onDismiss) onDismiss();
    }, 6000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  if (!visible) return null;

  return (
    <div 
      onClick={() => {
        setVisible(false);
        if (onDismiss) onDismiss();
      }}
      className="fixed bottom-14 left-1/2 -translate-x-1/2 z-40 bg-slate-900/90 hover:bg-slate-900 text-white backdrop-blur-md px-3.5 py-1.5 rounded-full border border-emerald-500/40 shadow-xl flex items-center gap-2 cursor-pointer transition-all duration-300 animate-bounce"
    >
      <span className="flex items-center text-emerald-400">
        <svg className="w-4 h-4 animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
        <svg className="w-4 h-4 -ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </span>
      <span className="text-[11px] font-bold tracking-wider uppercase text-slate-100">
        Swipe or Use ← → Keys
      </span>
      <span className="text-[10px] text-slate-400 pl-1 hover:text-white">✕</span>
    </div>
  );
}

