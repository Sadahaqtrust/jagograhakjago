import { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';
import { CONSUMER_RIGHTS } from '../data/cpaData';
import type { ActiveTab } from './Navbar';

interface HeroSectionProps {
  onNavigate: (tab: ActiveTab, sectorId?: string) => void;
}

const ACCENT_STYLES = {
  saffron: {
    num: 'text-[#EA580C]',
    surface: 'hover:border-[#EA580C]/50',
    tint: 'bg-[#FFF7ED]',
  },
  cobalt: {
    num: 'text-[#2563EB]',
    surface: 'hover:border-[#2563EB]/50',
    tint: 'bg-[#EFF6FF]',
  },
  emerald: {
    num: 'text-[#059669]',
    surface: 'hover:border-[#059669]/50',
    tint: 'bg-[#ECFDF5]',
  },
  berry: {
    num: 'text-[#DB2777]',
    surface: 'hover:border-[#DB2777]/50',
    tint: 'bg-[#FDF2F8]',
  },
};

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);
  const [expandedRight, setExpandedRight] = useState<string | null>('01');

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Main 2-Column Editorial Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-6 lg:gap-8">
        <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-3xl p-6 sm:p-10 flex flex-col justify-between gap-8">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm font-medium text-zinc-500">
              <span className="font-mono text-[#EA580C] font-semibold">jagograhakjago.sadahaq.org</span>
              <span aria-hidden="true">·</span>
              <span>Consumer Protection Act, 2019</span>
              <span aria-hidden="true">·</span>
              <span>Modelled on jagograhakjago.gov.in</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.06] text-[#111318] [text-wrap:balance]">
              Know Your Rights. <span className="text-[#EA580C]">Claim What’s Yours.</span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl">
              India’s structured, mobile-first Consumer Protection reference built for a new generation. Browse every chapter, central rule, amendment, and CCPA Dark Pattern ban — plus a dedicated menu for Insurance (IRDAI &amp; Ombudsman), Banking (RBI), RERA, TRAI, FSSAI, and DGCA.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('cpa')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] bg-[#111318] hover:bg-zinc-800 active:scale-[0.99] text-white text-sm sm:text-base font-semibold rounded-2xl transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Explore CPA 2019 Acts &amp; Rules</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services', 'insurance')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D4ED8] text-sm sm:text-base font-semibold rounded-2xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Insurance &amp; IRDAI Services Menu</span>
            </button>
          </div>
        </div>

        {/* Visual Anchor Artwork Card */}
        <div className="lg:col-span-5 bg-white border border-zinc-200 rounded-3xl overflow-hidden flex flex-col">
          <div className="relative flex-1 min-h-[240px] sm:min-h-[300px] bg-[#FFF7ED]">
            {!imgError ? (
              <img
                src="/src/assets/images/hero_consumer_rights_1796454064093.jpg"
                alt="Editorial risograph illustration of young Indian consumers holding smartphones alongside balanced scales of consumer justice"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover lg:absolute lg:inset-0"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#FFF7ED] via-[#EFF6FF] to-[#ECFDF5]">
                <ShieldCheck className="w-14 h-14 text-[#EA580C] mb-3" />
                <p className="font-display text-lg font-bold text-[#111318]">Jago Grahak Jago</p>
                <p className="text-sm text-zinc-600 mt-1">Consumer Protection Act, 2019 &amp; Sectoral Rights</p>
              </div>
            )}
          </div>
          <div className="px-5 py-3.5 bg-white border-t border-zinc-100 flex items-center justify-between gap-4 text-xs text-zinc-500">
            <span className="font-medium text-[#111318]">Act No. 35 of 2019 · Enforced July 20, 2020</span>
            <span className="font-mono tabular-nums text-[#059669] font-semibold whitespace-nowrap">8 Chapters · 25+ Instruments</span>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column Key Numbers Strip */}
      <section aria-label="Key consumer protection figures" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onNavigate('helplines')}
          className="text-left bg-white border border-zinc-200 hover:border-[#EA580C]/60 rounded-2xl p-5 transition-colors cursor-pointer"
        >
          <p className="font-mono text-2xl sm:text-3xl font-bold text-[#EA580C] tabular-nums">1915</p>
          <p className="font-display text-sm sm:text-base font-bold text-[#111318] mt-1">National Helpline</p>
          <p className="text-xs sm:text-sm text-zinc-500 mt-0.5">Toll-free &amp; WhatsApp 8800001915</p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('toolkit')}
          className="text-left bg-white border border-zinc-200 hover:border-[#059669]/60 rounded-2xl p-5 transition-colors cursor-pointer"
        >
          <p className="font-mono text-2xl sm:text-3xl font-bold text-[#059669] tabular-nums">₹0 Fee</p>
          <p className="font-display text-sm sm:text-base font-bold text-[#111318] mt-1">Claims up to ₹5 Lakh</p>
          <p className="text-xs sm:text-sm text-zinc-500 mt-0.5">Zero court fee on e-Jagriti</p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('services', 'insurance')}
          className="text-left bg-white border border-zinc-200 hover:border-[#2563EB]/60 rounded-2xl p-5 transition-colors cursor-pointer"
        >
          <p className="font-mono text-2xl sm:text-3xl font-bold text-[#2563EB] tabular-nums">₹50 Lakh</p>
          <p className="font-display text-sm sm:text-base font-bold text-[#111318] mt-1">Insurance Ombudsman</p>
          <p className="text-xs sm:text-sm text-zinc-500 mt-0.5">Free IRDAI claim redressal</p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('toolkit')}
          className="text-left bg-white border border-zinc-200 hover:border-[#DB2777]/60 rounded-2xl p-5 transition-colors cursor-pointer"
        >
          <p className="font-mono text-2xl sm:text-3xl font-bold text-[#DB2777] tabular-nums">13 Traps</p>
          <p className="font-display text-sm sm:text-base font-bold text-[#111318] mt-1">Dark Patterns Banned</p>
          <p className="text-xs sm:text-sm text-zinc-500 mt-0.5">Notified under CCPA 2023</p>
        </button>
      </section>

      {/* Quick Sector Shortcuts Strip — Direct Jump into Dedicated Services Menu */}
      <section className="bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs sm:text-sm font-medium text-zinc-500">Dedicated Sectoral Directory · 8 Regulated Domains</p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111318] mt-1">
              Jump Straight to Your Service Sector
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('services', 'insurance')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] cursor-pointer whitespace-nowrap self-start sm:self-auto"
          >
            <span>Open Full Services Menu</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { id: 'insurance', title: 'Insurance & IRDAI', sub: 'Ombudsman · 1-Hr Cashless', accent: 'text-[#2563EB] bg-[#EFF6FF] hover:bg-[#DBEAFE]' },
            { id: 'banking', title: 'Banking, UPI & RBI', sub: 'Zero Fraud Liability · 14448', accent: 'text-[#C2410C] bg-[#FFF7ED] hover:bg-[#FFEDD5]' },
            { id: 'ecommerce', title: 'E-Commerce & CCPA', sub: '48h Reply · Dark Patterns', accent: 'text-[#BE185D] bg-[#FDF2F8] hover:bg-[#FCE7F3]' },
            { id: 'telecom', title: 'Telecom & TRAI', sub: '1909 DND · Outage Rebate', accent: 'text-[#047857] bg-[#ECFDF5] hover:bg-[#D1FAE5]' },
            { id: 'realestate', title: 'Real Estate & RERA', sub: 'Delay Interest · 5-Yr Warranty', accent: 'text-[#C2410C] bg-[#FFF7ED] hover:bg-[#FFEDD5]' },
            { id: 'food', title: 'Food, MRP & FSSAI', sub: 'No Over-MRP · 14-Digit ID', accent: 'text-[#047857] bg-[#ECFDF5] hover:bg-[#D1FAE5]' },
            { id: 'aviation', title: 'Aviation & DGCA', sub: '₹20k Bumped · 24h Free Cancel', accent: 'text-[#2563EB] bg-[#EFF6FF] hover:bg-[#DBEAFE]' },
            { id: 'markets', title: 'SEBI, Stocks & Gold', sub: 'SCORES 2.0 · 6-Digit HUID', accent: 'text-[#BE185D] bg-[#FDF2F8] hover:bg-[#FCE7F3]' },
          ].map((sector) => (
            <button
              key={sector.id}
              type="button"
              onClick={() => onNavigate('services', sector.id)}
              className={`text-left rounded-2xl p-4 min-h-[84px] transition-colors cursor-pointer flex flex-col justify-between ${sector.accent}`}
            >
              <span className="font-display text-sm sm:text-base font-bold leading-snug">{sector.title}</span>
              <span className="text-xs opacity-80 mt-2 block">{sector.sub}</span>
            </button>
          ))}
        </div>
      </section>

      {/* The 6 Core Consumer Rights — Interactive Editorial Grid */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs sm:text-sm font-medium text-zinc-500">Consumer Protection Act, 2019 · Section 2(9)</p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111318] mt-1">
              Your 6 Statutory Consumer Rights
            </h2>
          </div>
          <p className="text-sm text-zinc-500">Tap any right to see a real-life example.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {CONSUMER_RIGHTS.map((right) => {
            const style = ACCENT_STYLES[right.accent];
            const isOpen = expandedRight === right.number;
            return (
              <div
                key={right.number}
                className={`bg-white border border-zinc-200 ${style.surface} rounded-2xl p-5 sm:p-6 transition-colors flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-zinc-500 mb-3">
                    <span className={`font-mono font-bold text-sm ${style.num}`}>{right.number}.</span>
                    <span className="font-mono">{right.section}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#111318]">{right.title}</h3>
                  <p className="text-sm text-zinc-600 leading-relaxed mt-2">{right.summary}</p>
                </div>

                <div className="mt-4 pt-4 border-t border-zinc-100">
                  <button
                    type="button"
                    onClick={() => setExpandedRight(isOpen ? null : right.number)}
                    className="w-full flex items-center justify-between text-xs sm:text-sm font-semibold text-[#111318] min-h-[36px] cursor-pointer"
                  >
                    <span>Real-world example</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-zinc-500" /> : <ChevronDown className="w-4 h-4 text-zinc-500" />}
                  </button>
                  {isOpen && (
                    <p className={`mt-2.5 p-3.5 rounded-xl text-xs sm:text-sm text-zinc-700 leading-relaxed ${style.tint}`}>
                      {right.everydayExample}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
