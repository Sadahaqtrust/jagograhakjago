import { useState } from 'react';
import { Check, CheckSquare, Copy, ExternalLink, Square } from 'lucide-react';
import { NATIONAL_HELPLINES, type NationalHelpline } from '../data/servicesData';

const ACCENT_CLASSES: Record<NationalHelpline['accent'], { num: string; btn: string }> = {
  saffron: { num: 'text-[#EA580C]', btn: 'bg-[#EA580C] hover:bg-[#C2410C] text-white' },
  cobalt: { num: 'text-[#2563EB]', btn: 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white' },
  emerald: { num: 'text-[#059669]', btn: 'bg-[#059669] hover:bg-[#047857] text-white' },
  berry: { num: 'text-[#DB2777]', btn: 'bg-[#DB2777] hover:bg-[#BE185D] text-white' },
};

const EVIDENCE_ITEMS = [
  { id: 'invoice', label: 'Tax Invoice, Receipt, Policy Document, or Order Confirmation PDF' },
  { id: 'payment', label: 'UPI UTR / Bank Statement / Card Transaction Proof showing consideration paid' },
  { id: 'proof', label: 'Unboxing video, timestamped photos, dark-pattern checkout screenshots, or surveyor report' },
  { id: 'gro', label: 'Written complaint sent to the brand/insurer Grievance Redressal Officer (with Ticket ID)' },
  { id: 'id', label: 'Aadhaar / PAN / Address Proof for OTP registration on e-Jagriti or Ombudsman portal' },
];

export default function HelplinesDirectory() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [checkedItems, setCheckedItems] = useState<string[]>(['invoice', 'payment']);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(key);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const toggleChecklist = (id: string) => {
    setCheckedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="space-y-8">
      {/* Header */}
      <div className="bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 space-y-3">
        <p className="text-xs sm:text-sm font-medium text-zinc-500">
          Verified Official Government &amp; Statutory Redressal Channels
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111318] [text-wrap:balance]">
          Helplines &amp; Grievance Filing Roadmap
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 max-w-3xl leading-relaxed">
          Start with the company’s Grievance Officer, escalate free via National Consumer Helpline (1915) or the sectoral Ombudsman (IRDAI / RBI / AirSewa), and file formal legal claims online from home via e-Jagriti.
        </p>
      </div>

      {/* 4-Step Filing Roadmap */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            step: '01',
            title: 'Document Everything',
            desc: 'Save invoice, UPI UTR, screenshots, and record unboxing videos immediately.',
            color: 'text-[#EA580C]',
          },
          {
            step: '02',
            title: 'Email Grievance Officer',
            desc: 'Write to the brand/insurer GRO. Mandatory 48h ack (E-Com) & 15–30 day reply.',
            color: 'text-[#2563EB]',
          },
          {
            step: '03',
            title: 'NCH 1915 / Ombudsman',
            desc: 'File free on NCH 1915, Bima Bharosa (Insurance), or RBI CMS (Banking).',
            color: 'text-[#059669]',
          },
          {
            step: '04',
            title: 'File on e-Jagriti',
            desc: 'File formal Consumer Commission claim from your home city (₹0 up to ₹5 Lakh).',
            color: 'text-[#DB2777]',
          },
        ].map((item) => (
          <div key={item.step} className="bg-white border border-zinc-200 rounded-2xl p-5 space-y-2">
            <span className={`font-mono text-sm font-bold tabular-nums ${item.color}`}>{item.step}.</span>
            <h2 className="font-display text-lg font-bold text-[#111318]">{item.title}</h2>
            <p className="text-sm text-zinc-600 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Official Portals & Helplines Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {NATIONAL_HELPLINES.map((item) => {
          const style = ACCENT_CLASSES[item.accent];
          const isNumeric = /\d/.test(item.number);
          const isCopied = copiedId === item.name;

          return (
            <article
              key={item.name}
              className="bg-white border border-zinc-200 rounded-2xl p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-2.5">
                <p className="text-xs font-medium text-zinc-500">{item.availability}</p>
                <h3 className="font-display text-xl font-bold text-[#111318]">{item.name}</h3>
                <p className={`font-mono text-2xl font-bold tabular-nums ${style.num}`}>
                  {item.number}
                </p>
                <p className="text-sm text-zinc-600 leading-relaxed">{item.scope}</p>
              </div>

              <div className="flex items-center gap-2 pt-4 border-t border-zinc-100">
                <a
                  href={item.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${style.btn}`}
                >
                  <span>{item.portalLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
                {isNumeric && (
                  <button
                    type="button"
                    onClick={() => handleCopy(item.name, item.number)}
                    aria-label={`Copy ${item.number}`}
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center bg-zinc-100 hover:bg-zinc-200 text-[#111318] rounded-xl transition-colors cursor-pointer shrink-0"
                  >
                    {isCopied ? <Check className="w-4 h-4 text-[#059669]" /> : <Copy className="w-4 h-4" />}
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Interactive Pre-Filing Evidence Checklist */}
      <div className="bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-zinc-500">Before You Submit a Complaint</p>
            <h2 className="font-display text-2xl font-bold text-[#111318] mt-0.5">
              Filing Readiness Checklist
            </h2>
          </div>
          <p className="font-mono text-sm font-semibold text-[#059669] tabular-nums">
            {checkedItems.length} / {EVIDENCE_ITEMS.length} Ready
          </p>
        </div>

        <div className="divide-y divide-zinc-100">
          {EVIDENCE_ITEMS.map((item) => {
            const checked = checkedItems.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleChecklist(item.id)}
                className="w-full py-3.5 min-h-[48px] flex items-start gap-3 text-left cursor-pointer group"
              >
                {checked ? (
                  <CheckSquare className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-5 h-5 text-zinc-400 group-hover:text-[#111318] shrink-0 mt-0.5" />
                )}
                <span className={`text-sm leading-relaxed ${checked ? 'text-zinc-500 line-through' : 'text-[#111318] font-medium'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
