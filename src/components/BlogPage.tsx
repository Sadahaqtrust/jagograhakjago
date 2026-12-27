import { useState } from 'react';
import { ExternalLink, Film, Image as ImageIcon, Newspaper } from 'lucide-react';
import {
  AWARENESS_ADS,
  OFFICIAL_SOURCES,
  THEMES,
  type AwarenessAd,
} from '../data/awarenessAds';

const MEDIA_LABELS: Record<AwarenessAd['mediaType'], string> = {
  print: 'Print ad',
  video: 'Video',
  poster: 'Poster',
};

const MEDIA_ICONS: Record<AwarenessAd['mediaType'], typeof Newspaper> = {
  print: Newspaper,
  video: Film,
  poster: ImageIcon,
};

export default function BlogPage() {
  const [activeTheme, setActiveTheme] = useState<string>('all');

  const visibleAds =
    activeTheme === 'all'
      ? AWARENESS_ADS
      : AWARENESS_ADS.filter((ad) => ad.theme === activeTheme);

  const chipClass = (selected: boolean) =>
    `px-3.5 py-2 min-h-[40px] rounded-xl text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] ${
      selected
        ? 'bg-[#EA580C] text-white'
        : 'bg-white border border-zinc-200 text-zinc-600 hover:text-[#111318]'
    }`;

  return (
    <section className="space-y-8">
      {/* Header */}
      <div className="bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 space-y-3">
        <p className="text-xs sm:text-sm font-medium text-zinc-500">
          Source: Department of Consumer Affairs, Government of India
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111318] [text-wrap:balance]">
          Jago Grahak Jago Awareness Blog
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 max-w-3xl leading-relaxed">
          Official consumer awareness advertisements and campaigns, grouped by theme. Each item links to its original government source.
        </p>
      </div>

      {/* Theme filter */}
      <div role="group" aria-label="Filter by theme" className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveTheme('all')}
          aria-pressed={activeTheme === 'all'}
          className={chipClass(activeTheme === 'all')}
        >
          All
        </button>
        {THEMES.map((theme) => (
          <button
            key={theme}
            type="button"
            onClick={() => setActiveTheme(theme)}
            aria-pressed={activeTheme === theme}
            className={chipClass(activeTheme === theme)}
          >
            {theme}
          </button>
        ))}
      </div>

      {visibleAds.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleAds.map((ad) => {
            const Icon = MEDIA_ICONS[ad.mediaType];
            return (
              <article
                key={ad.id}
                className="bg-white border border-zinc-200 rounded-2xl p-5 flex flex-col gap-3"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-zinc-500">
                  <Icon className="w-4 h-4 text-[#EA580C]" aria-hidden="true" />
                  <span>{MEDIA_LABELS[ad.mediaType]}</span>
                  {ad.year !== undefined && <span>· {ad.year}</span>}
                </div>
                <h2 className="font-display text-lg font-extrabold text-[#111318]">{ad.title}</h2>
                <p className="text-sm text-zinc-600 leading-relaxed flex-1">{ad.description}</p>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-zinc-500">{ad.theme}</span>
                  <a
                    href={ad.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#EA580C] hover:text-[#C2410C]"
                  >
                    View source
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 space-y-4">
          <h2 className="font-display text-xl font-extrabold text-[#111318]">
            Archive being compiled
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 max-w-3xl leading-relaxed">
            We are compiling the official awareness advertisements and will list each one only with a verified government source link. Until then, browse the official campaign material directly:
          </p>
          <div className="flex flex-wrap gap-3">
            {OFFICIAL_SOURCES.map((source) => (
              <a
                key={source.url}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold rounded-xl transition-colors"
              >
                {source.label}
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
