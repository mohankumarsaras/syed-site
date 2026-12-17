import React, { useState } from 'react';
import { products, productCategories } from '../data/products';
import { IconArrowRight, IconChevronLeft, IconChevronRight } from '../components/Icons';

export default function MachinerySlide({ onSelectQuote }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeProductIndex, setActiveProductIndex] = useState(0);

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory);

  const currentProduct = filteredProducts[activeProductIndex] || filteredProducts[0] || products[0];

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    setActiveProductIndex(0);
  };

  const handlePrevProduct = () => {
    setActiveProductIndex(prev => (prev > 0 ? prev - 1 : filteredProducts.length - 1));
  };

  const handleNextProduct = () => {
    setActiveProductIndex(prev => (prev < filteredProducts.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className="h-full w-full flex flex-col justify-between p-3.5 sm:p-6 lg:p-8 xl:p-12 overflow-y-auto no-scrollbar bg-slate-50 text-slate-800">
      {/* Slide Top Bar */}
      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200 mb-1">
            Machinery Portfolio
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 font-heading">
            Industrial E-Waste Shredders, PCB Lines & Scrap Balers
          </h2>
        </div>

        {/* Category Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1 no-scrollbar">
          <button
            onClick={() => handleCategoryChange('all')}
            className={`px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'bg-white text-slate-700 hover:text-emerald-800 border border-slate-200'
            }`}
          >
            All Machinery ({products.length})
          </button>
          {productCategories.map(cat => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'bg-white text-slate-700 hover:text-emerald-800 border border-slate-200'
              }`}
            >
              {cat.name.split('&')[0].trim()}
            </button>
          ))}
        </div>
      </div>

      {/* Main Interactive Product Showcase */}
      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto w-full my-auto py-2 sm:py-4">
        <div className="glass-card rounded-3xl p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center shadow-xl">
          {/* Left Column: Visual Product Media (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/90 relative group shadow-sm">
              <img
                src={currentProduct.images?.[0] || "/images/products/complete-plant.svg"}
                alt={currentProduct.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.target.src = "/images/products/complete-plant.svg";
                }}
              />
              <div className="absolute top-2.5 sm:top-3 left-2.5 sm:left-3 glass-card px-2.5 py-1 rounded-lg text-[10px] font-bold text-emerald-800 uppercase tracking-wider border border-white/70 shadow-xs">
                {currentProduct.categoryName}
              </div>

              {/* Prev / Next Model Navigation Overlays */}
              <div className="absolute bottom-2.5 sm:bottom-3 right-2.5 sm:right-3 flex items-center gap-1.5">
                <button
                  onClick={handlePrevProduct}
                  aria-label="Previous product model"
                  className="p-1.5 sm:p-2 rounded-xl glass-card hover:bg-white text-slate-800 border border-white/60 shadow-xs cursor-pointer transition-all hover:scale-105"
                >
                  <IconChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-[10px] sm:text-[11px] font-mono text-emerald-800 glass-card px-2.5 py-1.5 rounded-xl border border-white/60 font-bold shadow-xs">
                  {activeProductIndex + 1}/{filteredProducts.length}
                </span>
                <button
                  onClick={handleNextProduct}
                  aria-label="Next product model"
                  className="p-1.5 sm:p-2 rounded-xl glass-card hover:bg-white text-slate-800 border border-white/60 shadow-xs cursor-pointer transition-all hover:scale-105"
                >
                  <IconChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Specifications & Technical Flow (7 cols) */}
          <div className="lg:col-span-7 space-y-3.5 sm:space-y-4">
            <div>
              <div className="text-[11px] sm:text-xs text-emerald-700 font-bold uppercase tracking-wider mb-1">
                {currentProduct.tagline}
              </div>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 font-heading">
                {currentProduct.name}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1.5 sm:mt-2 leading-relaxed">
                {currentProduct.description}
              </p>
            </div>

            {/* Technical Highlights / Specs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-2.5 pt-1">
              {Array.isArray(currentProduct.specifications) ? (
                currentProduct.specifications.slice(0, 3).map((spec, idx) => (
                  <div key={idx} className="p-2.5 sm:p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">{spec.parameter || spec.label || 'Spec'}</div>
                    <div className="text-xs font-bold text-emerald-800 mt-0.5">{spec.value}</div>
                  </div>
                ))
              ) : currentProduct.specifications && (
                Object.entries(currentProduct.specifications).slice(0, 3).map(([key, value]) => (
                  <div key={key} className="p-2.5 sm:p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">{key}</div>
                    <div className="text-xs font-bold text-emerald-800 mt-0.5">{typeof value === 'object' ? value.value || JSON.stringify(value) : value}</div>
                  </div>
                ))
              )}
            </div>

            {/* Key Advantages */}
            <div className="space-y-1.5 pt-1">
              <div className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">Engineered Advantages</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2">
                {currentProduct.features?.slice(0, 4).map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                    <span className="text-emerald-700 font-bold flex-shrink-0">✓</span>
                    <span className="text-[11px] sm:text-xs">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action CTA */}
            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={() => onSelectQuote(currentProduct.name)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-sm transition-all cursor-pointer"
              >
                <span>Request Pricing & Specs for {currentProduct.name}</span>
                <IconArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
