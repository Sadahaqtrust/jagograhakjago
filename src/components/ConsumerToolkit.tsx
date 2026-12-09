import { useEffect, useMemo, useState } from 'react';
import { Calculator, Check, Copy, ExternalLink, Eye, FileText, ShieldAlert } from 'lucide-react';
import { DARK_PATTERNS, type DarkPatternItem } from '../data/cpaData';

type ToolkitSubTab = 'calculator' | 'drafter' | 'dark-patterns';

interface ConsumerToolkitProps {
  initialSubTab?: ToolkitSubTab;
  initialSectorPreset?: string;
}

interface DraftTemplateConfig {
  id: string;
  label: string;
  authority: string;
  statutoryRef: string;
  demandSummary: string;
  defaultCompany: string;
  defaultRef: string;
  defaultAmount: string;
  defaultIssue: string;
}

const DRAFT_TEMPLATES: DraftTemplateConfig[] = [
  {
    id: 'insurance',
    label: 'Insurance Claim / Cashless Delay (IRDAI)',
    authority: 'Grievance Redressal Officer (GRO) & Insurance Ombudsman Escalation Notice',
    statutoryRef:
      'IRDAI (Protection of Policyholders’ Interests, Operations and Allied Matters of Insurers) Regulations, 2024 (1-hour cashless / 3-hour final discharge / 30-day free-look mandate), Insurance Ombudsman Rules, 2017 (as amended 2021), and Section 2(11) of the Consumer Protection Act, 2019',
    demandSummary:
      'settle the full admissible claim / release cashless approval immediately along with applicable delayed-settlement interest',
    defaultCompany: 'Star Health / HDFC ERGO / Insurer Name',
    defaultRef: 'POL-2026-884120 / CLM-99210',
    defaultAmount: '185000',
    defaultIssue:
      'Cashless discharge authorization was delayed beyond the mandatory 3-hour IRDAI limit and arbitrary non-medical deductions were applied.',
  },
  {
    id: 'ecommerce',
    label: 'E-Commerce Refund / Defective Delivery (CPA 2019)',
    authority: 'Resident Grievance Officer (under E-Commerce Rules, 2020)',
    statutoryRef:
      'Consumer Protection Act, 2019 (Section 2(47) Unfair Trade Practice & Chapter VI Product Liability) read with Rule 4(4), Rule 4(5), and Rule 6 of the Consumer Protection (E-Commerce) Rules, 2020',
    demandSummary:
      'process a full refund to my original payment mode within 7 days and confirm grievance resolution within the mandatory statutory period',
    defaultCompany: 'E-Commerce Platform / D2C Brand',
    defaultRef: 'ORD-409-291044',
    defaultAmount: '14999',
    defaultIssue:
      'Delivered a defective / wrong item and support refused return citing an arbitrary "no-return" policy contrary to E-Commerce Rules.',
  },
  {
    id: 'banking',
    label: 'Unauthorized UPI / Card Debit or Failed Reversal (RBI)',
    authority: 'Principal Nodal Officer (Bank / Payment System Operator)',
    statutoryRef:
      'RBI Circular DBR.No.Leg.BC.78/09.07.005/2017-18 (Zero Customer Liability on Unauthorized Electronic Transactions), RBI Turnaround Time Circular (₹100/day auto-compensation beyond T+5 days), and Reserve Bank – Integrated Ombudsman Scheme, 2021',
    demandSummary:
      'issue immediate shadow credit within 10 working days / reverse the failed transaction along with statutory ₹100/day delay compensation',
    defaultCompany: 'HDFC / SBI / ICICI / UPI Payment Bank',
    defaultRef: 'UTR-609182736455',
    defaultAmount: '25000',
    defaultIssue:
      'Failed UPI debit / unauthorized electronic transfer reported immediately within 3 working days has not been reversed.',
  },
  {
    id: 'service-charge',
    label: 'Forced Restaurant Service Charge (CCPA 2022)',
    authority: 'Manager / Proprietor & National Consumer Helpline Escalation',
    statutoryRef:
      'CCPA Guidelines to Prevent Unfair Trade Practices and Protection of Consumer Interest with Regard to Levy of Service Charge in Hotels and Restaurants (July 4, 2022) and Section 2(47) of the Consumer Protection Act, 2019',
    demandSummary:
      'refund the involuntary service charge and GST levied thereon immediately',
    defaultCompany: 'Restaurant / Café Name',
    defaultRef: 'INV-2026-4418',
    defaultAmount: '640',
    defaultIssue:
      'A 10% mandatory "Service Charge" was added by default to the dining bill and staff refused to remove it despite my request.',
  },
  {
    id: 'aviation',
    label: 'Flight Cancellation / Denied Boarding / Refund (DGCA)',
    authority: 'Airline Nodal Officer & MoCA AirSewa Escalation',
    statutoryRef:
      'DGCA Civil Aviation Requirements (CAR), Section 3 – Air Transport, Series M, Part IV (Facilities to be provided to passengers due to denied boarding, cancellation, and delays) and Consumer Protection Act, 2019',
    demandSummary:
      'refund the full fare to my original bank/card account (not credit shell) plus statutory DGCA cash compensation',
    defaultCompany: 'IndiGo / Air India / Akasa Air',
    defaultRef: 'PNR-XY7K9Q',
    defaultAmount: '12450',
    defaultIssue:
      'Flight was cancelled with less than 2 weeks notice / boarding was denied due to overbooking and cash compensation under DGCA CAR was refused.',
  },
];

function computeJurisdiction(amount: number, isUnfairContract: boolean) {
  if (isUnfairContract) {
    if (amount <= 100000000) {
      return {
        commission: 'State Consumer Disputes Redressal Commission',
        legalBasis: 'Section 47(1)(a)(ii), CPA 2019 (Unfair Contracts up to ₹10 Crore)',
        fee: amount <= 5000000 ? '₹2,000' : amount <= 10000000 ? '₹2,000' : amount <= 20000000 ? '₹2,500' : '₹4,000',
        accent: 'text-[#2563EB]',
        bgSoft: 'bg-[#EFF6FF]',
      };
    }
    return {
      commission: 'National Consumer Disputes Redressal Commission (NCDRC)',
      legalBasis: 'Section 58(1)(a)(ii), CPA 2019 (Unfair Contracts above ₹10 Crore)',
      fee: '₹7,500',
      accent: 'text-[#059669]',
      bgSoft: 'bg-[#ECFDF5]',
    };
  }

  // Standard Pecuniary Jurisdiction under G.S.R. 912(E) (Dec 30, 2021) + Filing Fee Rules 2020
  if (amount <= 500000) {
    return {
      commission: 'District Consumer Disputes Redressal Commission',
      legalBasis: 'Jurisdiction Rules, 2021 (Consideration paid ≤ ₹50 Lakh)',
      fee: '₹0 (Nil Fee)',
      accent: 'text-[#059669]',
      bgSoft: 'bg-[#ECFDF5]',
    };
  }
  if (amount <= 1000000) {
    return {
      commission: 'District Consumer Disputes Redressal Commission',
      legalBasis: 'Jurisdiction Rules, 2021 (Consideration paid ≤ ₹50 Lakh)',
      fee: '₹200',
      accent: 'text-[#EA580C]',
      bgSoft: 'bg-[#FFF7ED]',
    };
  }
  if (amount <= 2000000) {
    return {
      commission: 'District Consumer Disputes Redressal Commission',
      legalBasis: 'Jurisdiction Rules, 2021 (Consideration paid ≤ ₹50 Lakh)',
      fee: '₹400',
      accent: 'text-[#EA580C]',
      bgSoft: 'bg-[#FFF7ED]',
    };
  }
  if (amount <= 5000000) {
    return {
      commission: 'District Consumer Disputes Redressal Commission',
      legalBasis: 'Jurisdiction Rules, 2021 (Consideration paid ≤ ₹50 Lakh)',
      fee: '₹1,000',
      accent: 'text-[#EA580C]',
      bgSoft: 'bg-[#FFF7ED]',
    };
  }
  if (amount <= 10000000) {
    return {
      commission: 'State Consumer Disputes Redressal Commission',
      legalBasis: 'Jurisdiction Rules, 2021 (Above ₹50 Lakh up to ₹2 Crore)',
      fee: '₹2,000',
      accent: 'text-[#2563EB]',
      bgSoft: 'bg-[#EFF6FF]',
    };
  }
  if (amount <= 20000000) {
    return {
      commission: 'State Consumer Disputes Redressal Commission',
      legalBasis: 'Jurisdiction Rules, 2021 (Above ₹50 Lakh up to ₹2 Crore)',
      fee: '₹2,500',
      accent: 'text-[#2563EB]',
      bgSoft: 'bg-[#EFF6FF]',
    };
  }
  if (amount <= 100000000) {
    return {
      commission: 'National Consumer Disputes Redressal Commission (NCDRC)',
      legalBasis: 'Jurisdiction Rules, 2021 (Consideration paid above ₹2 Crore)',
      fee: '₹5,000',
      accent: 'text-[#059669]',
      bgSoft: 'bg-[#ECFDF5]',
    };
  }
  return {
    commission: 'National Consumer Disputes Redressal Commission (NCDRC)',
    legalBasis: 'Jurisdiction Rules, 2021 (Consideration paid above ₹2 Crore)',
    fee: '₹7,500',
    accent: 'text-[#059669]',
    bgSoft: 'bg-[#ECFDF5]',
  };
}

export default function ConsumerToolkit({
  initialSubTab = 'calculator',
  initialSectorPreset,
}: ConsumerToolkitProps) {
  const [subTab, setSubTab] = useState<ToolkitSubTab>(initialSubTab);

  // Calculator state
  const [amountInput, setAmountInput] = useState<string>('350000');
  const [isUnfairContract, setIsUnfairContract] = useState(false);

  // Drafter state
  const [templateId, setTemplateId] = useState<string>('insurance');
  const [consumerName, setConsumerName] = useState('Aarav Sharma');
  const [companyName, setCompanyName] = useState(DRAFT_TEMPLATES[0].defaultCompany);
  const [refNumber, setRefNumber] = useState(DRAFT_TEMPLATES[0].defaultRef);
  const [claimAmount, setClaimAmount] = useState(DRAFT_TEMPLATES[0].defaultAmount);
  const [issueDetails, setIssueDetails] = useState(DRAFT_TEMPLATES[0].defaultIssue);
  const [copied, setCopied] = useState(false);

  // Dark pattern spotter state
  const [dpFilter, setDpFilter] = useState<'All' | DarkPatternItem['category']>('All');
  const [dpImgError, setDpImgError] = useState(false);

  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  useEffect(() => {
    if (!initialSectorPreset) return;
    const matched = DRAFT_TEMPLATES.find((t) => t.id === initialSectorPreset);
    if (matched) {
      setTemplateId(matched.id);
      setCompanyName(matched.defaultCompany);
      setRefNumber(matched.defaultRef);
      setClaimAmount(matched.defaultAmount);
      setIssueDetails(matched.defaultIssue);
      setSubTab('drafter');
    }
  }, [initialSectorPreset]);

  const numericAmount = Math.max(0, Number(amountInput.replace(/[^0-9.]/g, '')) || 0);
  const calcResult = useMemo(
    () => computeJurisdiction(numericAmount, isUnfairContract),
    [numericAmount, isUnfairContract]
  );

  const activeTemplate =
    DRAFT_TEMPLATES.find((t) => t.id === templateId) ?? DRAFT_TEMPLATES[0];

  const handleTemplateSwitch = (id: string) => {
    const next = DRAFT_TEMPLATES.find((t) => t.id === id);
    if (!next) return;
    setTemplateId(next.id);
    setCompanyName(next.defaultCompany);
    setRefNumber(next.defaultRef);
    setClaimAmount(next.defaultAmount);
    setIssueDetails(next.defaultIssue);
    setCopied(false);
  };

  const formattedClaimAmount = useMemo(() => {
    const num = Number(claimAmount.replace(/[^0-9.]/g, ''));
    return Number.isFinite(num) && num > 0 ? `₹${num.toLocaleString('en-IN')}` : `₹${claimAmount || '0'}`;
  }, [claimAmount]);

  const generatedNotice = useMemo(() => {
    const today = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
    return `FORMAL CONSUMER GRIEVANCE & STATUTORY NOTICE

Date: ${today}
To: ${activeTemplate.authority}
Organization: ${companyName || '[Company / Insurer Name]'}

Subject: Formal Grievance & Demand for Resolution — Ref No. ${refNumber || '[Order / Policy / PNR No.]'} (Amount: ${formattedClaimAmount})

Dear Sir / Madam,

I am writing as a bona fide consumer under Section 2(7) of the Consumer Protection Act, 2019 regarding Reference No. ${refNumber || '[Reference]'} involving a consideration / claim value of ${formattedClaimAmount}.

1. Summary of Deficiency / Unfair Trade Practice:
${issueDetails || '[Describe issue clearly with dates and invoice/claim proof]'}

2. Statutory Provisions Invoked:
This conduct violates my statutory rights under the ${activeTemplate.statutoryRef}.

3. Relief Demanded:
You are hereby requested to ${activeTemplate.demandSummary} within 15 calendar days of receipt of this notice (and acknowledge this grievance within 48 hours where applicable).

Please note that failing satisfactory resolution within the statutory window, I shall escalate this matter without further notice to the National Consumer Helpline (1915), the relevant Sectoral Ombudsman / Regulator, and the jurisdictional Consumer Disputes Redressal Commission via e-Jagriti seeking full refund/claim settlement, interest, and compensation for mental agony and litigation costs.

Supporting documents (Invoice / Policy Copy / Payment Proof / Screenshots) are attached.

Sincerely,
${consumerName || '[Your Full Name]'}
(Drafted via jagograhakjago.sadahaq.org — Consumer Rights Reference)`;
  }, [activeTemplate, companyName, refNumber, formattedClaimAmount, issueDetails, consumerName]);

  const handleCopyNotice = async () => {
    try {
      await navigator.clipboard.writeText(generatedNotice);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const visibleDarkPatterns = useMemo(() => {
    if (dpFilter === 'All') return DARK_PATTERNS;
    return DARK_PATTERNS.filter((d) => d.category === dpFilter);
  }, [dpFilter]);

  return (
    <section className="space-y-6">
      {/* Toolkit Header + Segmented Tool Switcher */}
      <div className="bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="space-y-2 max-w-3xl">
          <p className="text-xs sm:text-sm font-medium text-zinc-500">
            Interactive Consumer Action Suite · Free Self-Help Utilities
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111318] [text-wrap:balance]">
            Smart Rights Toolkit
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
            Calculate your exact Consumer Commission &amp; statutory court fee, draft a law-backed grievance email in 30 seconds, or check whether an app checkout uses one of India’s 13 banned Dark Patterns.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Consumer toolkit tabs"
          className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-1.5 bg-zinc-100 rounded-2xl"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'calculator'}
            onClick={() => setSubTab('calculator')}
            className={`flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-xl text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
              subTab === 'calculator'
                ? 'bg-white text-[#111318] shadow-sm'
                : 'text-zinc-600 hover:text-[#111318]'
            }`}
          >
            <Calculator className="w-4 h-4 text-[#EA580C] shrink-0" />
            <span>Court &amp; Fee Calculator</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'drafter'}
            onClick={() => setSubTab('drafter')}
            className={`flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-xl text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
              subTab === 'drafter'
                ? 'bg-white text-[#111318] shadow-sm'
                : 'text-zinc-600 hover:text-[#111318]'
            }`}
          >
            <FileText className="w-4 h-4 text-[#2563EB] shrink-0" />
            <span>Notice &amp; Grievance Drafter</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'dark-patterns'}
            onClick={() => setSubTab('dark-patterns')}
            className={`flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-xl text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
              subTab === 'dark-patterns'
                ? 'bg-white text-[#111318] shadow-sm'
                : 'text-zinc-600 hover:text-[#111318]'
            }`}
          >
            <Eye className="w-4 h-4 text-[#DB2777] shrink-0" />
            <span>13 Dark Patterns Spotter</span>
          </button>
        </div>
      </div>

      {/* TAB 1: JURISDICTION & FEE CALCULATOR */}
      {subTab === 'calculator' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs font-medium text-zinc-500">Jurisdiction Rules 2021 · Commissions Rules 2020</p>
              <h2 className="font-display text-2xl font-bold text-[#111318] mt-1">
                Enter Consideration Paid (₹)
              </h2>
              <p className="text-sm text-zinc-600 mt-1">
                Under CPA 2019, jurisdiction is determined strictly by the amount you <strong>actually paid</strong> for the goods or services — NOT the compensation you claim.
              </p>
            </div>

            <div className="space-y-2">
              <label htmlFor="consideration-amount" className="block text-sm font-semibold text-[#111318]">
                Amount Paid (INR ₹)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 font-mono text-lg font-bold text-zinc-400">
                  ₹
                </span>
                <input
                  id="consideration-amount"
                  type="number"
                  min={0}
                  step={1000}
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  className="w-full min-h-[52px] pl-10 pr-4 py-3 bg-[#FAFAF8] border border-zinc-300 focus:border-[#EA580C] focus:bg-white rounded-2xl font-mono text-xl font-bold tabular-nums text-[#111318] focus:outline-none"
                />
              </div>
              <p className="text-xs font-mono text-zinc-500 tabular-nums">
                Formatted: ₹{numericAmount.toLocaleString('en-IN')}
              </p>
            </div>

            {/* Quick Presets */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-zinc-500">Quick Examples</p>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: '₹25,000 (Phone/Order)', val: '25000' },
                  { label: '₹3.5 Lakh (Car/Health)', val: '350000' },
                  { label: '₹35 Lakh (Flat/Surgery)', val: '3500000' },
                  { label: '₹85 Lakh (Real Estate)', val: '8500000' },
                  { label: '₹2.5 Cr (High Value)', val: '25000000' },
                ].map((preset) => (
                  <button
                    key={preset.val}
                    type="button"
                    onClick={() => setAmountInput(preset.val)}
                    className="px-3 py-2 min-h-[40px] bg-zinc-100 hover:bg-zinc-200 text-xs font-semibold text-[#111318] rounded-xl transition-colors cursor-pointer tabular-nums"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Dispute Type Toggle */}
            <div className="pt-2 border-t border-zinc-100 space-y-2">
              <p className="text-xs font-semibold text-zinc-500">Dispute Type</p>
              <div className="grid grid-cols-2 gap-2 p-1 bg-zinc-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => setIsUnfairContract(false)}
                  className={`py-2.5 px-3 min-h-[42px] text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                    !isUnfairContract ? 'bg-white text-[#111318] shadow-sm' : 'text-zinc-600'
                  }`}
                >
                  Regular Dispute
                </button>
                <button
                  type="button"
                  onClick={() => setIsUnfairContract(true)}
                  className={`py-2.5 px-3 min-h-[42px] text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                    isUnfairContract ? 'bg-white text-[#111318] shadow-sm' : 'text-zinc-600'
                  }`}
                >
                  Unfair Contract (Sec. 2(46))
                </button>
              </div>
            </div>
          </div>

          {/* Calculated Result Card */}
          <div className="lg:col-span-6 bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className={`p-5 rounded-2xl ${calcResult.bgSoft} space-y-2`}>
              <p className="text-xs font-semibold text-zinc-600">Jurisdictional Forum</p>
              <h3 className={`font-display text-2xl sm:text-3xl font-extrabold leading-tight ${calcResult.accent}`}>
                {calcResult.commission}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-700 font-medium">{calcResult.legalBasis}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-[#FAFAF8] border border-zinc-200">
                <p className="text-xs font-medium text-zinc-500">Statutory Court Fee</p>
                <p className="font-mono text-2xl font-bold text-[#111318] tabular-nums mt-1">
                  {calcResult.fee}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-[#FAFAF8] border border-zinc-200">
                <p className="text-xs font-medium text-zinc-500">Limitation Period</p>
                <p className="font-mono text-2xl font-bold text-[#111318] tabular-nums mt-1">
                  2 Years
                </p>
              </div>
            </div>

            <ul className="space-y-2.5 text-sm text-zinc-700">
              <li className="flex items-start gap-2.5">
                <span className="font-mono text-xs font-bold text-[#EA580C] mt-1">01.</span>
                <span><strong>Where to File (Sec. 34(2)(d)):</strong> File where YOU reside or personally work for gain — no need to travel to the company’s headquarters.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono text-xs font-bold text-[#2563EB] mt-1">02.</span>
                <span><strong>No Lawyer Required:</strong> You may argue your own case online via video conferencing or authorize a family member/representative.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono text-xs font-bold text-[#059669] mt-1">03.</span>
                <span><strong>Mediation Refund:</strong> If settled through the attached Consumer Mediation Cell, 100% of your court fee is refunded.</span>
              </li>
            </ul>

            <a
              href="https://e-jagriti.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] bg-[#111318] hover:bg-zinc-800 text-white text-sm font-semibold rounded-2xl transition-colors"
            >
              <span>File Online on e-Jagriti Portal</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}

      {/* TAB 2: STATUTORY GRIEVANCE / NOTICE DRAFTER */}
      {subTab === 'drafter' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 bg-white border border-zinc-200 rounded-3xl p-6 space-y-5">
            <div>
              <p className="text-xs font-medium text-zinc-500">Instant Statutory Email / Notice Generator</p>
              <h2 className="font-display text-xl font-bold text-[#111318] mt-0.5">
                Customize Your Grievance Details
              </h2>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="draft-category" className="block text-xs font-semibold text-zinc-600">
                Select Issue Category
              </label>
              <select
                id="draft-category"
                value={templateId}
                onChange={(e) => handleTemplateSwitch(e.target.value)}
                className="w-full min-h-[46px] px-3.5 py-2.5 bg-[#FAFAF8] border border-zinc-300 focus:border-[#2563EB] rounded-xl text-sm font-medium text-[#111318] focus:outline-none"
              >
                {DRAFT_TEMPLATES.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="consumer-name" className="block text-xs font-semibold text-zinc-600">
                  Your Full Name
                </label>
                <input
                  id="consumer-name"
                  type="text"
                  value={consumerName}
                  onChange={(e) => setConsumerName(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 bg-[#FAFAF8] border border-zinc-300 focus:border-[#2563EB] rounded-xl text-sm text-[#111318] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="claim-amount" className="block text-xs font-semibold text-zinc-600">
                  Disputed Amount (₹)
                </label>
                <input
                  id="claim-amount"
                  type="text"
                  value={claimAmount}
                  onChange={(e) => setClaimAmount(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 bg-[#FAFAF8] border border-zinc-300 focus:border-[#2563EB] rounded-xl font-mono text-sm tabular-nums text-[#111318] focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="company-name" className="block text-xs font-semibold text-zinc-600">
                Company / Insurer / Bank / Airline Name
              </label>
              <input
                id="company-name"
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 bg-[#FAFAF8] border border-zinc-300 focus:border-[#2563EB] rounded-xl text-sm text-[#111318] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="ref-number" className="block text-xs font-semibold text-zinc-600">
                Order / Policy / Claim / UTR / PNR Number
              </label>
              <input
                id="ref-number"
                type="text"
                value={refNumber}
                onChange={(e) => setRefNumber(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 bg-[#FAFAF8] border border-zinc-300 focus:border-[#2563EB] rounded-xl font-mono text-sm text-[#111318] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="issue-summary" className="block text-xs font-semibold text-zinc-600">
                What Happened? (Include dates)
              </label>
              <textarea
                id="issue-summary"
                rows={3}
                value={issueDetails}
                onChange={(e) => setIssueDetails(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#FAFAF8] border border-zinc-300 focus:border-[#2563EB] rounded-xl text-sm text-[#111318] focus:outline-none leading-relaxed"
              />
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-3xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-zinc-500">Ready-to-Send Legal Draft</p>
                <h3 className="font-display text-lg font-bold text-[#111318]">
                  Copy &amp; Email to Grievance Officer / Portal
                </h3>
              </div>
              <button
                type="button"
                onClick={handleCopyNotice}
                className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  copied
                    ? 'bg-[#059669] text-white'
                    : 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white'
                }`}
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied to Clipboard' : 'Copy Full Notice'}</span>
              </button>
            </div>

            <pre className="p-5 bg-[#FAFAF8] border border-zinc-200 rounded-2xl text-xs sm:text-sm font-mono text-zinc-800 whitespace-pre-wrap leading-relaxed overflow-x-auto">
              {generatedNotice}
            </pre>
          </div>
        </div>
      )}

      {/* TAB 3: 13 DARK PATTERNS SPOTTER */}
      {subTab === 'dark-patterns' && (
        <div className="space-y-6">
          {/* Editorial Artwork Banner */}
          <div className="bg-white border border-zinc-200 rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <p className="text-xs font-bold text-[#DB2777]">
                  CCPA Notification F. No. J-25/1/2023 · Enforced Nov 30, 2023
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111318] [text-wrap:balance]">
                  13 Deceptive App Tricks Outlawed in India
                </h2>
                <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                  Whether it is a hidden convenience fee jumping in at the last checkout step, a pre-ticked travel insurance add-on, or an impossible-to-cancel free trial — all 13 Dark Patterns are officially punishable unfair trade practices.
                </p>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar p-1.5 bg-zinc-100 rounded-2xl self-start max-w-full">
                {(['All', 'Pricing', 'Checkout', 'Subscriptions', 'Interface'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setDpFilter(cat)}
                    className={`px-3.5 py-2 min-h-[40px] rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      dpFilter === cat
                        ? 'bg-white text-[#111318] shadow-sm'
                        : 'text-zinc-600 hover:text-[#111318]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-5 relative min-h-[210px] bg-[#FDF2F8] border-t md:border-t-0 md:border-l border-zinc-100">
              {!dpImgError ? (
                <img
                  src="/src/assets/images/dark_patterns_shield_1796454066622.jpg"
                  alt="Editorial risograph illustration of a magnifying lens breaking through deceptive digital maze dark patterns on a smartphone"
                  referrerPolicy="no-referrer"
                  onError={() => setDpImgError(true)}
                  className="w-full h-full object-cover md:absolute md:inset-0"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                  <ShieldAlert className="w-12 h-12 text-[#DB2777] mb-2" />
                  <p className="font-display font-bold text-[#111318]">CCPA Dark Patterns 2023</p>
                </div>
              )}
            </div>
          </div>

          {/* 13 Dark Patterns Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleDarkPatterns.map((dp) => (
              <article
                key={dp.id}
                className="bg-white border border-zinc-200 rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-zinc-500">
                    <span className="font-mono font-bold text-[#DB2777] tabular-nums">{dp.index}.</span>
                    <span className="font-medium">{dp.category}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#111318]">{dp.name}</h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">{dp.explanation}</p>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-zinc-100 text-xs sm:text-sm">
                  <p className="text-zinc-800">
                    <span className="font-semibold text-[#111318]">Spotted in the wild: </span>
                    {dp.spottedInWild}
                  </p>
                  <p className="p-3 rounded-xl bg-[#FDF2F8] text-zinc-800">
                    <span className="font-semibold text-[#BE185D]">Action: </span>
                    {dp.actionTip}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
