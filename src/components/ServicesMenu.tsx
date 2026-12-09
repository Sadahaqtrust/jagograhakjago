import { useState } from 'react';
import { ArrowRight, ExternalLink, FileEdit, Shield } from 'lucide-react';
import { SECTOR_SERVICES, type SectorService } from '../data/servicesData';

interface ServicesMenuProps {
  selectedSectorId: string;
  onSelectSector: (sectorId: string) => void;
  onDraftForSector: (sectorId: string) => void;
}

const ACCENT_MAP: Record<
  SectorService['accent'],
  { text: string; bgSoft: string; activeBtn: string; button: string }
> = {
  cobalt: {
    text: 'text-[#2563EB]',
    bgSoft: 'bg-[#EFF6FF]',
    activeBtn: 'bg-[#2563EB] text-white',
    button: 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white',
  },
  saffron: {
    text: 'text-[#EA580C]',
    bgSoft: 'bg-[#FFF7ED]',
    activeBtn: 'bg-[#EA580C] text-white',
    button: 'bg-[#EA580C] hover:bg-[#C2410C] text-white',
  },
  emerald: {
    text: 'text-[#059669]',
    bgSoft: 'bg-[#ECFDF5]',
    activeBtn: 'bg-[#059669] text-white',
    button: 'bg-[#059669] hover:bg-[#047857] text-white',
  },
  berry: {
    text: 'text-[#DB2777]',
    bgSoft: 'bg-[#FDF2F8]',
    activeBtn: 'bg-[#DB2777] text-white',
    button: 'bg-[#DB2777] hover:bg-[#BE185D] text-white',
  },
};

export default function ServicesMenu({
  selectedSectorId,
  onSelectSector,
  onDraftForSector,
}: ServicesMenuProps) {
  const [insuranceImgError, setInsuranceImgError] = useState(false);

  const activeSector =
    SECTOR_SERVICES.find((s) => s.id === selectedSectorId) ?? SECTOR_SERVICES[0];
  const theme = ACCENT_MAP[activeSector.accent];

  return (
    <section className="space-y-6">
      {/* Page Header */}
      <div className="bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 space-y-2">
        <p className="text-xs sm:text-sm font-medium text-zinc-500">
          Dedicated Sectoral Services Menu · Statutory Regulators &amp; Ombudsmen
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111318] [text-wrap:balance]">
          Sectoral Acts, Regulators &amp; Ombudsman Remedies
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 max-w-3xl leading-relaxed">
          Beyond the Consumer Protection Act, 2019, specialized sectors like Insurance (IRDAI &amp; Ombudsman), Banking (RBI), Real Estate (RERA), Telecom (TRAI), Food (FSSAI), Aviation (DGCA), and Markets (SEBI) grant faster, often zero-fee statutory protection. Select any service below.
        </p>
      </div>

      {/* Mobile Horizontal Sector Switcher */}
      <div className="lg:hidden">
        <div
          role="tablist"
          aria-label="Select service sector"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1"
        >
          {SECTOR_SERVICES.map((sector) => {
            const isActive = sector.id === activeSector.id;
            const sTheme = ACCENT_MAP[sector.accent];
            return (
              <button
                key={sector.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectSector(sector.id)}
                className={`px-4 py-2.5 min-h-[44px] rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? sTheme.activeBtn
                    : 'bg-white border border-zinc-200 text-zinc-700 hover:text-[#111318]'
                }`}
              >
                {sector.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop 2-Column Dedicated Services Menu + Structured Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Dedicated Services Menu Sidebar (Desktop) */}
        <aside
          aria-label="Sectoral services menu"
          className="hidden lg:block lg:col-span-3 lg:sticky lg:top-24 bg-white border border-zinc-200 rounded-3xl p-3 space-y-1"
        >
          <p className="px-3 pt-2 pb-2 text-xs font-bold text-zinc-500">
            Select a Service Sector ({SECTOR_SERVICES.length})
          </p>
          {SECTOR_SERVICES.map((sector, idx) => {
            const isActive = sector.id === activeSector.id;
            const sTheme = ACCENT_MAP[sector.accent];
            return (
              <button
                key={sector.id}
                type="button"
                onClick={() => onSelectSector(sector.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`w-full text-left px-3.5 py-3 min-h-[52px] rounded-2xl transition-all cursor-pointer flex items-center justify-between gap-2 ${
                  isActive
                    ? `${sTheme.activeBtn}`
                    : 'text-zinc-700 hover:bg-zinc-100 hover:text-[#111318]'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`font-mono text-xs tabular-nums ${isActive ? 'text-white/80' : 'text-zinc-400'}`}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm font-semibold truncate">{sector.shortName}</span>
                  </div>
                  <p className={`text-xs truncate mt-0.5 pl-6 ${isActive ? 'text-white/85' : 'text-zinc-500'}`}>
                    {sector.regulatorAcronym}
                  </p>
                </div>
                {isActive && <ArrowRight className="w-4 h-4 shrink-0" />}
              </button>
            );
          })}
        </aside>

        {/* Right Detailed Sector Workspace */}
        <div className="lg:col-span-9 space-y-6">
          {/* Sector Hero Card */}
          <div className="bg-white border border-zinc-200 rounded-3xl overflow-hidden">
            <div className={`grid grid-cols-1 ${activeSector.id === 'insurance' ? 'md:grid-cols-12' : ''} items-stretch`}>
              <div className={`${activeSector.id === 'insurance' ? 'md:col-span-7' : ''} p-6 sm:p-8 flex flex-col justify-between gap-5`}>
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-zinc-500">
                    <span className={`font-bold ${theme.text}`}>{activeSector.regulatorAcronym}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeSector.regulator}</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111318] [text-wrap:balance]">
                    {activeSector.fullName}
                  </h2>
                  <p className={`text-sm sm:text-base font-semibold ${theme.text}`}>
                    {activeSector.headline}
                  </p>
                  <p className="text-sm sm:text-[15px] text-zinc-600 leading-relaxed">
                    {activeSector.overview}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={activeSector.grievancePortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${theme.button}`}
                  >
                    <span>Open {activeSector.grievancePortalName}</span>
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onDraftForSector(activeSector.id)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] bg-zinc-100 hover:bg-zinc-200 text-[#111318] rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <FileEdit className="w-4 h-4 shrink-0" />
                    <span>Draft Grievance Notice</span>
                  </button>
                </div>
              </div>

              {/* Dedicated Risograph Illustration for Featured Insurance Sector */}
              {activeSector.id === 'insurance' && (
                <div className="md:col-span-5 bg-[#EFF6FF] relative min-h-[220px] border-t md:border-t-0 md:border-l border-zinc-100">
                  {!insuranceImgError ? (
                    <img
                      src="/src/assets/images/sector_insurance_shield_1796454066026.jpg"
                      alt="Editorial risograph illustration of a protective umbrella and architectural shield representing IRDAI and Insurance Ombudsman protection"
                      referrerPolicy="no-referrer"
                      onError={() => setInsuranceImgError(true)}
                      className="w-full h-full object-cover md:absolute md:inset-0"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                      <Shield className="w-12 h-12 text-[#2563EB] mb-2" />
                      <p className="font-display font-bold text-[#111318]">IRDAI &amp; Insurance Ombudsman</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* 3-Column Operational Metrics Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200 border-t border-zinc-200 bg-[#FAFAF8]">
              <div className="p-4 sm:p-5">
                <p className="text-xs font-medium text-zinc-500">Official Helpline</p>
                <p className="font-mono text-sm sm:text-base font-bold text-[#111318] tabular-nums mt-1">
                  {activeSector.helplineNumber}
                </p>
              </div>
              <div className="p-4 sm:p-5">
                <p className="text-xs font-medium text-zinc-500">Monetary Jurisdiction / Relief</p>
                <p className="font-mono text-sm sm:text-base font-bold text-[#111318] tabular-nums mt-1">
                  {activeSector.monetaryCap}
                </p>
              </div>
              <div className="p-4 sm:p-5">
                <p className="text-xs font-medium text-zinc-500">Filing Fee</p>
                <p className={`font-mono text-sm sm:text-base font-bold tabular-nums mt-1 ${theme.text}`}>
                  {activeSector.filingFee}
                </p>
              </div>
            </div>
          </div>

          {/* Applicable Acts, Rules & Regulations */}
          <div className="bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs font-medium text-zinc-500">Statutory Framework · {activeSector.regulatorAcronym}</p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#111318] mt-0.5">
                Acts, Rules &amp; Binding Regulations
              </h3>
            </div>

            <div className="divide-y divide-zinc-200">
              {activeSector.actsAndRules.map((act, idx) => (
                <div key={act.name} className="py-5 first:pt-0 last:pb-0 space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-lg font-bold text-[#111318]">
                      <span className={`font-mono text-sm mr-2 tabular-nums ${theme.text}`}>
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      {act.name}
                    </h4>
                    <span className="font-mono text-xs text-zinc-500">{act.citation}</span>
                  </div>
                  <p className="text-sm text-zinc-600 leading-relaxed">{act.summary}</p>
                  <ul className="space-y-2 pt-1">
                    {act.keyRights.map((right, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2.5 text-sm text-zinc-800 leading-relaxed">
                        <span className={`font-mono text-xs font-bold mt-1 shrink-0 ${theme.text}`}>—</span>
                        <span>{right}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Two-Column Bottom Row: Everyday Scenarios + Escalation Ladder */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Everyday Scenarios */}
            <div className={`border border-zinc-200 rounded-3xl p-6 space-y-4 ${theme.bgSoft}`}>
              <div>
                <p className={`text-xs font-bold ${theme.text}`}>When to Invoke These Laws</p>
                <h3 className="font-display text-xl font-bold text-[#111318] mt-0.5">
                  Common Violations You Can Challenge
                </h3>
              </div>
              <ul className="space-y-3">
                {activeSector.genZScenarios.map((scenario, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-zinc-800 leading-relaxed">
                    <span className={`font-mono text-xs font-bold mt-1 shrink-0 tabular-nums ${theme.text}`}>
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span>{scenario}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Step-by-Step Escalation Ladder */}
            <div className="bg-white border border-zinc-200 rounded-3xl p-6 space-y-4">
              <div>
                <p className="text-xs font-medium text-zinc-500">Mandatory Escalation Hierarchy</p>
                <h3 className="font-display text-xl font-bold text-[#111318] mt-0.5">
                  How to Escalate Step by Step
                </h3>
              </div>

              <ol className="space-y-4">
                {activeSector.escalationPath.map((step) => (
                  <li key={step.level} className="pb-4 border-b border-zinc-100 last:border-b-0 last:pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className={`font-mono font-bold ${theme.text}`}>{step.level}</span>
                      <span className="font-mono text-zinc-500 tabular-nums">{step.timeline}</span>
                    </div>
                    <p className="font-display text-base font-bold text-[#111318] mt-1">{step.authority}</p>
                    <p className="text-sm text-zinc-600 leading-relaxed mt-1">{step.action}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
