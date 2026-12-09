import { useMemo, useState } from 'react';
import { Bookmark, ChevronDown, ChevronUp, ExternalLink, Search, X } from 'lucide-react';
import { STATUTORY_ITEMS, type StatutoryCategory, type StatutoryItem } from '../data/cpaData';

interface CpaArchiveProps {
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
}

type FilterOption = 'all' | StatutoryCategory | 'saved';

const CATEGORY_TABS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'All Instruments' },
  { id: 'act-chapter', label: 'CPA 2019 Act (8 Chapters)' },
  { id: 'central-rule', label: 'Central Rules' },
  { id: 'amendment', label: 'Amendments (2021–2025)' },
  { id: 'ccpa-guideline', label: 'CCPA Guidelines' },
  { id: 'saved', label: 'Saved' },
];

const ACCENT_TEXT: Record<StatutoryItem['accent'], string> = {
  saffron: 'text-[#EA580C]',
  cobalt: 'text-[#2563EB]',
  emerald: 'text-[#059669]',
  berry: 'text-[#DB2777]',
};

const ACCENT_BG_SOFT: Record<StatutoryItem['accent'], string> = {
  saffron: 'bg-[#FFF7ED]',
  cobalt: 'bg-[#EFF6FF]',
  emerald: 'bg-[#ECFDF5]',
  berry: 'bg-[#FDF2F8]',
};

export default function CpaArchive({ bookmarks, onToggleBookmark }: CpaArchiveProps) {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>('cpa-ch1');

  const counts = useMemo(() => {
    return {
      all: STATUTORY_ITEMS.length,
      'act-chapter': STATUTORY_ITEMS.filter((i) => i.category === 'act-chapter').length,
      'central-rule': STATUTORY_ITEMS.filter((i) => i.category === 'central-rule').length,
      amendment: STATUTORY_ITEMS.filter((i) => i.category === 'amendment').length,
      'ccpa-guideline': STATUTORY_ITEMS.filter((i) => i.category === 'ccpa-guideline').length,
      saved: STATUTORY_ITEMS.filter((i) => bookmarks.includes(i.id)).length,
    };
  }, [bookmarks]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STATUTORY_ITEMS.filter((item) => {
      if (filter === 'saved' && !bookmarks.includes(item.id)) return false;
      if (filter !== 'all' && filter !== 'saved' && item.category !== filter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.citation.toLowerCase().includes(q) ||
        item.tldr.toLowerCase().includes(q) ||
        item.keyProvisions.some((p) => p.toLowerCase().includes(q)) ||
        item.penaltiesOrRemedies.toLowerCase().includes(q)
      );
    });
  }, [filter, query, bookmarks]);

  return (
    <section className="space-y-8">
      {/* Header & Search */}
      <div className="bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-zinc-500">
              Ministry of Consumer Affairs, Food &amp; Public Distribution · Structured Legal Compendium
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111318] [text-wrap:balance]">
              Consumer Protection Act, 2019 — Acts, Rules &amp; Amendments
            </h1>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              Every chapter of Act No. 35 of 2019, notified Central Rules, post-2020 Gazette Amendments, and landmark CCPA Guidelines decoded into clear, actionable takeaways.
            </p>
          </div>

          {/* Search box */}
          <div className="relative w-full lg:w-96">
            <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search rules, sections, ₹50 lakh, dark patterns..."
              aria-label="Search acts, rules, and amendments"
              className="w-full min-h-[46px] pl-11 pr-10 py-2.5 bg-[#FAFAF8] border border-zinc-200 focus:border-[#EA580C] focus:bg-white rounded-2xl text-sm text-[#111318] placeholder:text-zinc-400 focus:outline-none transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-zinc-400 hover:text-[#111318] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Segmented Filter Bar — Scrollable on mobile, crisp buttons */}
        <div
          role="tablist"
          aria-label="Filter legal instruments"
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar p-1.5 bg-zinc-100 rounded-2xl"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = filter === tab.id;
            const count = counts[tab.id];
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 min-h-[40px] rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer tabular-nums ${
                  isActive
                    ? 'bg-white text-[#111318] shadow-sm'
                    : 'text-zinc-600 hover:text-[#111318]'
                }`}
              >
                {tab.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Pecuniary Jurisdiction Quick Reference Table (2019 Original vs Dec 2021 Amendment) */}
      {(filter === 'all' || filter === 'amendment' || filter === 'central-rule') && !query && (
        <div className="bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-zinc-500">G.S.R. 912(E) · Revised Dec 30, 2021</p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#111318] mt-0.5">
                Active 3-Tier Consumer Commission Limits (Consideration Paid)
              </h2>
            </div>
            <span className="font-mono text-xs font-semibold text-[#059669]">Currently In Force</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[540px]">
              <thead>
                <tr className="border-b border-zinc-200 text-xs font-semibold text-zinc-500">
                  <th className="py-3 pr-4">Commission Tier</th>
                  <th className="py-3 px-4">Original 2019 Act</th>
                  <th className="py-3 px-4">Revised 2021 Rule (Active)</th>
                  <th className="py-3 pl-4">Statutory Filing Fee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 text-sm">
                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-[#111318]">District Commission</td>
                  <td className="py-3.5 px-4 font-mono tabular-nums text-zinc-400 line-through">Up to ₹1 Crore</td>
                  <td className="py-3.5 px-4 font-mono tabular-nums font-semibold text-[#EA580C]">Up to ₹50 Lakh</td>
                  <td className="py-3.5 pl-4 font-mono tabular-nums text-zinc-700">₹0 (≤₹5L) · ₹200–₹1,000</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-[#111318]">State Commission</td>
                  <td className="py-3.5 px-4 font-mono tabular-nums text-zinc-400 line-through">₹1 Cr – ₹10 Cr</td>
                  <td className="py-3.5 px-4 font-mono tabular-nums font-semibold text-[#2563EB]">₹50 Lakh – ₹2 Crore</td>
                  <td className="py-3.5 pl-4 font-mono tabular-nums text-zinc-700">₹2,000 – ₹2,500</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-[#111318]">National Commission (NCDRC)</td>
                  <td className="py-3.5 px-4 font-mono tabular-nums text-zinc-400 line-through">Above ₹10 Crore</td>
                  <td className="py-3.5 px-4 font-mono tabular-nums font-semibold text-[#059669]">Above ₹2 Crore</td>
                  <td className="py-3.5 pl-4 font-mono tabular-nums text-zinc-700">₹5,000 – ₹7,500</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Results List */}
      {filteredItems.length === 0 ? (
        <div className="bg-white border border-zinc-200 rounded-3xl p-10 text-center space-y-3">
          <p className="font-display text-xl font-bold text-[#111318]">
            {filter === 'saved' ? 'No saved acts or rules yet' : 'No matching legal provisions found'}
          </p>
          <p className="text-sm text-zinc-500 max-w-md mx-auto">
            {filter === 'saved'
              ? 'Tap the bookmark icon on any chapter, rule, amendment, or CCPA guideline to build your personal quick-reference list.'
              : 'Try searching for broader terms like "e-commerce", "dark patterns", "50 lakh", "product liability", or "mediation".'}
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              setQuery('');
            }}
            className="mt-2 px-5 py-2.5 bg-[#111318] text-white text-sm font-semibold rounded-xl cursor-pointer"
          >
            View All Instruments
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredItems.map((item) => {
            const isExpanded = expandedId === item.id;
            const isBookmarked = bookmarks.includes(item.id);

            return (
              <article
                key={item.id}
                className="bg-white border border-zinc-200 rounded-2xl transition-colors overflow-hidden"
              >
                <div className="p-5 sm:p-6">
                  {/* Quiet Unboxed Metadata Row (Zero Pills!) */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-zinc-500">
                      <span className={`font-semibold ${ACCENT_TEXT[item.accent]}`}>{item.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-zinc-600">{item.citation}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.date}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleBookmark(item.id)}
                      aria-label={isBookmarked ? `Remove ${item.title} from saved` : `Save ${item.title}`}
                      className={`min-h-[40px] min-w-[40px] -mt-2 -mr-2 flex items-center justify-center rounded-xl transition-colors cursor-pointer shrink-0 ${
                        isBookmarked
                          ? 'text-[#EA580C] bg-[#FFF7ED]'
                          : 'text-zinc-400 hover:text-[#111318] hover:bg-zinc-100'
                      }`}
                    >
                      <Bookmark className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  {/* Title & Plain-Language TL;DR */}
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                    className="w-full text-left mt-2 group cursor-pointer focus-visible:outline-none"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#111318] group-hover:text-[#EA580C] transition-colors leading-snug">
                        {item.title}
                      </h3>
                      <span className="mt-1 text-zinc-400 group-hover:text-[#111318] shrink-0">
                        {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </span>
                    </div>
                    <p className="text-sm sm:text-[15px] text-zinc-600 leading-relaxed mt-2 max-w-4xl">
                      {item.tldr}
                    </p>
                  </button>

                  {/* Expanded Structured Statutory Provisions */}
                  {isExpanded && (
                    <div className="mt-5 pt-5 border-t border-zinc-100 space-y-5">
                      <div className="space-y-2.5">
                        <h4 className="text-xs font-bold tracking-wide text-zinc-500">Key Statutory Provisions</h4>
                        <ul className="space-y-2.5">
                          {item.keyProvisions.map((clause, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-3 text-sm text-zinc-700 leading-relaxed"
                            >
                              <span className={`font-mono text-xs font-bold mt-1 shrink-0 tabular-nums ${ACCENT_TEXT[item.accent]}`}>
                                {String(idx + 1).padStart(2, '0')}.
                              </span>
                              <span>{clause}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className={`p-4 rounded-2xl ${ACCENT_BG_SOFT[item.accent]} flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
                        <div className="space-y-1">
                          <p className="text-xs font-bold text-[#111318]">Remedies, Penalties &amp; Impact</p>
                          <p className="text-sm text-zinc-700 leading-relaxed">{item.penaltiesOrRemedies}</p>
                        </div>
                        <a
                          href={item.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[40px] bg-white border border-zinc-200 hover:border-zinc-400 text-[#111318] text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                        >
                          <span>{item.sourcePortal}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
