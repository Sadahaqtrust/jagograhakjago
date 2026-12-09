export interface SectorAct {
  name: string;
  citation: string;
  summary: string;
  keyRights: string[];
}

export interface EscalationStep {
  level: string;
  authority: string;
  timeline: string;
  action: string;
}

export interface SectorService {
  id: string;
  shortName: string;
  fullName: string;
  regulator: string;
  regulatorAcronym: string;
  accent: 'cobalt' | 'saffron' | 'emerald' | 'berry';
  headline: string;
  overview: string;
  grievancePortalName: string;
  grievancePortalUrl: string;
  helplineNumber: string;
  monetaryCap: string;
  filingFee: string;
  actsAndRules: SectorAct[];
  genZScenarios: string[];
  escalationPath: EscalationStep[];
}

export interface NationalHelpline {
  name: string;
  number: string;
  portalLabel: string;
  portalUrl: string;
  scope: string;
  availability: string;
  accent: 'saffron' | 'cobalt' | 'emerald' | 'berry';
}

export const SECTOR_SERVICES: SectorService[] = [
  {
    id: 'insurance',
    shortName: 'Insurance & IRDAI',
    fullName: 'Insurance, Health, Motor & Life Policies',
    regulator: 'Insurance Regulatory and Development Authority of India',
    regulatorAcronym: 'IRDAI',
    accent: 'cobalt',
    headline: 'Claim denied or cashless hospital approval stuck? Know your IRDAI & Ombudsman powers.',
    overview:
      'Every health, term life, motor, travel, and gadget insurance policy sold in India is governed by the Insurance Act, 1938 and regulated by IRDAI. Policyholders have a completely FREE, lawyer-free quasi-judicial remedy via the Insurance Ombudsman for disputes up to ₹50 lakh, alongside strict 2024 IRDAI Master Circular turnaround timelines.',
    grievancePortalName: 'Bima Bharosa (IRDAI IGMS)',
    grievancePortalUrl: 'https://bimabharosa.irdai.gov.in',
    helplineNumber: '155255 / 1800-4254-732',
    monetaryCap: 'Up to ₹50 Lakh (Insurance Ombudsman)',
    filingFee: '₹0 (Completely Free)',
    actsAndRules: [
      {
        name: 'Insurance Act, 1938 (as amended by Insurance Laws Amendment Act, 2015)',
        citation: 'Act No. 4 of 1938 · Section 45 Indisputability Clause',
        summary: 'The parent statute governing all life, health, and general insurance contracts in India.',
        keyRights: [
          'Section 45 (3-Year Rule): No life insurance policy can be called into question on ANY ground whatsoever (even misstatement) after 3 years from issuance/revival.',
          'Statutory protection against arbitrary policy cancellation and mandatory solvency safeguards for insurers.',
        ],
      },
      {
        name: 'IRDA Act, 1999',
        citation: 'Act No. 41 of 1999 · Section 14',
        summary: 'Established IRDAI as India’s statutory insurance watchdog with the core mandate of protecting policyholder interests.',
        keyRights: [
          'Empowers IRDAI to regulate policy wordings, claim settlement ratios, surveyor conduct, and agent/broker mis-selling.',
          'Authorizes penalties on insurers violating turnaround times or policyholders’ protection regulations.',
        ],
      },
      {
        name: 'Insurance Ombudsman Rules, 2017 (Amended 2021)',
        citation: 'G.S.R. 413(E) · Amended G.S.R. 147(E), Mar 2021',
        summary: 'Creates 17 independent Insurance Ombudsman Centres across India for cost-free, fast dispute resolution without hiring a lawyer.',
        keyRights: [
          'Covers disputes up to ₹50 lakh (raised from ₹30 lakh via 2021 Amendment) including partial/full claim rejection, policy mis-selling, premium disputes, and delay in settlement.',
          '2021 Amendment expanded jurisdiction to include complaints against Insurance Brokers and enabled online complaint filing (cioins.co.in).',
          'Ombudsman award must be passed within 3 months and is legally BINDING on the insurer (compliance within 30 days), while the policyholder remains free to appeal to Consumer Commissions if unsatisfied.',
        ],
      },
      {
        name: 'IRDAI (Protection of Policyholders’ Interests, Operations & Allied Matters) Regulations, 2024',
        citation: 'IRDAI Master Circular on Health Insurance · May 2024',
        summary: 'Game-changing 2024 policyholder charter imposing strict hourly cashless hospital timelines and extended free-look periods.',
        keyRights: [
          '1-Hour Cashless Authorization: Insurers must decide on cashless pre-authorization requests within 1 hour of receipt.',
          '3-Hour Final Discharge: Final discharge authorization must be granted within 3 hours; any additional hospital charges caused by insurer delay must be borne by the insurer.',
          '30-Day Free-Look Period: Return any new life or health policy within 30 days of receipt (online or offline) for a full refund minus proportionate risk/medical charges.',
          'Moratorium Period reduced from 8 years to 5 years (60 months) — after 5 continuous years of health coverage, no claim can be contested except for proven fraud.',
          'Mandatory Customer Information Sheet (CIS) explaining exclusions, waiting periods, and sub-limits in simple language.',
        ],
      },
      {
        name: 'Motor Vehicles Act, 1988 (Chapter XI — Third-Party Insurance)',
        citation: 'Act No. 59 of 1988 (Amended 2019)',
        summary: 'Mandates third-party liability cover for all vehicles and establishes Motor Accident Claims Tribunals (MACT) plus cashless golden-hour treatment.',
        keyRights: [
          'Right to independent surveyor report copy within 7 days of request for own-damage motor claims.',
          'No claim rejection solely for minor technical delays where the accident is genuine and verifiable.',
        ],
      },
    ],
    genZScenarios: [
      'Hospital keeping you waiting 8+ hours at discharge for TPA cashless approval (violates IRDAI 3-hour rule).',
      'Bank relationship manager mis-selling a lock-in ULIP by calling it a "high-return FD" (use 30-day free-look or Bima Bharosa).',
      'Health insurer rejecting a claim citing an unrelated minor pre-existing condition after 5 continuous policy years.',
      'Two-wheeler / car insurer applying unfair depreciation deductions despite a Zero-Dep add-on.',
    ],
    escalationPath: [
      {
        level: 'Step 1',
        authority: 'Insurer Grievance Redressal Officer (GRO)',
        timeline: '15 days max',
        action: 'Email written complaint with Policy No., Claim No., and hospital/surveyor docs to the insurer’s GRO.',
      },
      {
        level: 'Step 2',
        authority: 'IRDAI Bima Bharosa Portal (155255)',
        timeline: '15 days tracking',
        action: 'Escalate on bimabharosa.irdai.gov.in if unresolved or unsatisfied. Automatically tracked by IRDAI.',
      },
      {
        level: 'Step 3',
        authority: 'Insurance Ombudsman (cioins.co.in)',
        timeline: 'Within 1 year of rejection · Award in 3 months',
        action: 'File online free of cost for claims up to ₹50 lakh (must wait 30 days after approaching insurer GRO first).',
      },
      {
        level: 'Step 4',
        authority: 'Consumer Commission (e-Jagriti)',
        timeline: 'Within 2 years of cause of action',
        action: 'File directly under CPA 2019 for deficiency in service + compensation for mental harassment (concurrent legal right).',
      },
    ],
  },
  {
    id: 'banking',
    shortName: 'Banking, UPI & RBI',
    fullName: 'Banks, UPI Fraud, Credit Cards & Loan Apps',
    regulator: 'Reserve Bank of India',
    regulatorAcronym: 'RBI',
    accent: 'saffron',
    headline: 'Unauthorized UPI debit, failed ATM cash, or harassing loan apps? RBI Ombudsman protects you.',
    overview:
      'All commercial banks, NBFCs, credit card issuers, UPI/wallet payment operators, and digital lending apps are regulated by the Reserve Bank of India under the unified Integrated Ombudsman Scheme, 2021.',
    grievancePortalName: 'RBI Complaint Management System (CMS)',
    grievancePortalUrl: 'https://cms.rbi.org.in',
    helplineNumber: '14448 (RBI) · 1930 (Cyber Fraud)',
    monetaryCap: 'Up to ₹20 Lakh compensation + ₹1 Lakh mental agony',
    filingFee: '₹0 (Completely Free)',
    actsAndRules: [
      {
        name: 'Reserve Bank – Integrated Ombudsman Scheme (RB-IOS), 2021',
        citation: 'One Nation, One Ombudsman · Nov 12, 2021',
        summary: 'Merged Banking, NBFC, and Digital Transactions Ombudsmen into a single window covering ANY "deficiency in service".',
        keyRights: [
          'File against banks, NBFCs (assets ≥ ₹100 Cr), PPIs/wallets, and Credit Information Companies (CIBIL/Experian) on cms.rbi.org.in.',
          'No restrictive list of grounds — any deficiency in service is maintainable after 30 days of unresolved bank complaint.',
        ],
      },
      {
        name: 'RBI Circular on Limiting Customer Liability in Unauthorised Electronic Banking Transactions',
        citation: 'DBR.No.Leg.BC.78/09.07.005/2017-18',
        summary: 'Guarantees ZERO financial liability on unauthorized online/card/UPI debits if reported quickly.',
        keyRights: [
          'ZERO Liability if fraud is due to bank negligence OR third-party breach reported within 3 working days.',
          'Shadow reversal: Bank must credit disputed amount back into your account within 10 working days of notification.',
        ],
      },
      {
        name: 'RBI Digital Lending Guidelines, 2022',
        citation: 'RBI/2022-23/111 · Sept 2, 2022',
        summary: 'Stops predatory instant loan apps from harvesting phone contacts, photos, or charging hidden interest.',
        keyRights: [
          'Direct bank-to-bank loan disbursal and repayment (no third-party pool accounts).',
          'Mandatory Key Fact Statement (KFS) showing exact APR (Annual Percentage Rate) and cooling-off period.',
          'Strict ban on accessing phone contacts, call logs, or media files; mandatory explicit consent for data.',
        ],
      },
      {
        name: 'RBI Credit Card & Debit Card Master Directions (2022 & Mar 2024 Amendment)',
        citation: 'DoR.AUT.REC.No.27/24.01.041/2022-23',
        summary: 'Gives cardholders control over billing cycles, unsolicited cards, and fast card closures.',
        keyRights: [
          'Card closure requests must be honored within 7 working days; delay incurs ₹500/day penalty payable by bank to you.',
          'Unsolicited credit card activation attracts a penalty of twice the billed amount reversed by the issuer.',
          'Right to choose card network (RuPay/Visa/Mastercard) and modify billing cycle at least once.',
        ],
      },
    ],
    genZScenarios: [
      'Failed UPI or ATM transaction debited from account not auto-reversed within T+5 days (entitles you to ₹100/day RBI compensation!).',
      'Credit card company delaying card cancellation beyond 7 working days (claim ₹500/day penalty).',
      'Instant BNPL / loan app harassing contacts or hiding 60%+ APR without a Key Fact Statement.',
      'Wrong CIBIL score entry not corrected within 30 days (₹100/day compensation under RBI 2023 CIBIL circular).',
    ],
    escalationPath: [
      {
        level: 'Step 1',
        authority: 'Cyber Crime Helpline 1930 (If Fraud) + Bank Nodal Officer',
        timeline: 'Immediately (within 3 working days for Zero Liability)',
        action: 'Block card/UPI, report fraud on 1930 / cybercrime.gov.in, and get a written complaint ticket from your bank.',
      },
      {
        level: 'Step 2',
        authority: 'Bank Principal Nodal Officer (PNO)',
        timeline: 'Wait up to 30 days max',
        action: 'Escalate internally if branch/support response is unsatisfactory.',
      },
      {
        level: 'Step 3',
        authority: 'RBI Integrated Ombudsman (cms.rbi.org.in)',
        timeline: 'After 30 days of bank filing or rejection',
        action: 'File online or call 14448 with complaint reference number and transaction proof.',
      },
    ],
  },
  {
    id: 'ecommerce',
    shortName: 'E-Commerce & CCPA',
    fullName: 'Online Shopping, Quick-Commerce & Digital Platforms',
    regulator: 'Central Consumer Protection Authority',
    regulatorAcronym: 'CCPA',
    accent: 'berry',
    headline: 'Fake delivery, non-refunded returns, or checkout dark patterns? E-Commerce Rules apply.',
    overview:
      'Marketplaces, inventory retailers, food delivery apps, cab aggregators, and D2C Instagram stores selling to Indian consumers must comply with CPA 2019, the E-Commerce Rules 2020/2021, and the Dark Patterns Guidelines 2023.',
    grievancePortalName: 'National Consumer Helpline (INGRAM)',
    grievancePortalUrl: 'https://consumerhelpline.gov.in',
    helplineNumber: '1915 · WhatsApp 8800001915',
    monetaryCap: 'Unlimited (via District/State/National Commissions)',
    filingFee: '₹0 on NCH · ₹0 on e-Jagriti up to ₹5 Lakh',
    actsAndRules: [
      {
        name: 'Consumer Protection (E-Commerce) Rules, 2020 & 2021 Amendment',
        citation: 'G.S.R. 462(E) & G.S.R. 328(E)',
        summary: 'Sets mandatory duties on marketplaces, sellers, and foreign entities serving India.',
        keyRights: [
          '48-hour mandatory acknowledgement + 30-day resolution timeline by Resident Grievance Officer.',
          'Cannot refuse return/refund for defective, counterfeit, late, or "not as described" items even on "No Return" tags.',
          'Mandatory disclosure of Country of Origin, seller legal identity, and full breakup of charges.',
        ],
      },
      {
        name: 'CCPA Dark Patterns Guidelines, 2023',
        citation: 'F. No. J-25/1/2023-CCPA · Nov 30, 2023',
        summary: 'Prohibits all 13 deceptive UI/UX practices across apps and websites.',
        keyRights: [
          'Outlaws Drip Pricing (hidden checkout fees), Basket Sneaking (pre-ticked add-ons), Subscription Traps, and False Urgency.',
          'Applies to both domestic and foreign platforms offering services in India.',
        ],
      },
      {
        name: 'BIS Standard IS 19000:2022 (Online Consumer Reviews)',
        citation: 'Bureau of Indian Standards · Nov 2022',
        summary: 'Framework for transparent, verified product reviews prohibiting fake/paid review manipulation.',
        keyRights: [
          'Platforms adopting the standard must verify reviewer authenticity and forbid editing negative reviews.',
          'Paid or incentivized reviews must be clearly disclosed.',
        ],
      },
    ],
    genZScenarios: [
      'Receiving a brick or wrong size on an "open-box / non-returnable" sale order — seller is still legally liable under E-Commerce Rules.',
      'Food or cab app adding hidden "rain/platform handling fees" only at the final payment screen (Drip Pricing).',
      'Instagram D2C thrift/fashion store ghosting you after taking UPI advance payment.',
      'Platform charging a ₹99 cancellation fee when they themselves cancel your order with zero compensation.',
    ],
    escalationPath: [
      {
        level: 'Step 1',
        authority: 'Platform Resident Grievance Officer',
        timeline: '48h ack · 30 days resolution',
        action: 'Email the published Grievance Officer (mandated on every Indian e-commerce website footer).',
      },
      {
        level: 'Step 2',
        authority: 'National Consumer Helpline (1915 / NCH App)',
        timeline: '15–45 days convergence resolution',
        action: 'Lodge complaint with invoice, unboxing video/photos, and Grievance Officer ticket ID. Over 1,000+ major brands are NCH convergence partners.',
      },
      {
        level: 'Step 3',
        authority: 'e-Jagriti Consumer Commission / CCPA',
        timeline: 'Formal adjudication + damages',
        action: 'File online from your home city for refund + compensation for mental agony and litigation costs.',
      },
    ],
  },
  {
    id: 'telecom',
    shortName: 'Telecom & TRAI',
    fullName: 'Mobile Operators, 5G/Fiber Broadband & Spam Calls',
    regulator: 'Telecom Regulatory Authority of India & DoT',
    regulatorAcronym: 'TRAI',
    accent: 'emerald',
    headline: 'Spam calls, hidden data packs, or blocked SIM porting? TRAI & Sanchar Saathi back you up.',
    overview:
      'Mobile carriers, DTH providers, and fiber broadband ISPs are governed by the TRAI Act, 1997, the Telecommunications Act, 2023, and TRAI’s strict consumer protection regulations.',
    grievancePortalName: 'Sanchar Saathi & TRAI DND 3.0',
    grievancePortalUrl: 'https://sancharsaathi.gov.in',
    helplineNumber: '198 (Operator) · 1909 (Spam/DND)',
    monetaryCap: 'Service rebate + CPA damages',
    filingFee: '₹0 (Completely Free)',
    actsAndRules: [
      {
        name: 'TRAI Act, 1997 & Telecommunications Act, 2023',
        citation: 'Act No. 24 of 1997 & Act No. 44 of 2023',
        summary: 'Establishes telecom consumer protection, tariff transparency, and anti-spoofing/fraud protections.',
        keyRights: [
          'Section 28 of Telecom Act 2023 mandates prior user consent for commercial messages and Do Not Disturb (DND) enforcement.',
          'Mandatory online grievance redressal mechanism for every telecom provider.',
        ],
      },
      {
        name: 'Telecom Consumers Complaint Redressal Regulations, 2012',
        citation: 'TRAI Regulation · Two-Tier Escalation',
        summary: 'Mandates a structured Toll-Free Complaint Centre (198) and an independent Appellate Authority for every service area.',
        keyRights: [
          'Unique Docket Number mandatory for every call/chat complaint.',
          'Billing complaints must be resolved within 4 weeks; excess charges refunded within 1 week of resolution.',
          'Broadband/network outage >24 hours requires proportionate bill rebate under TRAI QoS Regulations 2024.',
        ],
      },
      {
        name: 'TCCCPR, 2018 (DND & Unsolicited Commercial Communication)',
        citation: 'TRAI Anti-Spam Framework · 1909',
        summary: 'Protects subscribers against pesky telemarketing calls and SMS spam.',
        keyRights: [
          'Report any spam call/SMS within 3 days via TRAI DND 3.0 App or SMS to 1909 to trigger disconnection of the spammer’s line.',
          'Report suspected phishing/KYC scam calls directly on DoT Chakshu (sancharsaathi.gov.in).',
        ],
      },
    ],
    genZScenarios: [
      'Fiber broadband down for 3 days during WFH/exams — demand proportionate billing rebate under TRAI QoS rules.',
      'Carrier refusing to generate UPC code for Mobile Number Portability (MNP) without valid unpaid dues.',
      'Relentless spam loan/credit card calls despite Full DND — report via DND 3.0 App to penalize telemarketers.',
      'Checking unknown SIM cards issued fraudulently in your name using TAFCOP on Sanchar Saathi.',
    ],
    escalationPath: [
      {
        level: 'Step 1',
        authority: 'Operator Complaint Centre (Dial 198)',
        timeline: '3–7 days (Fault) · 4 weeks (Billing)',
        action: 'Register complaint and note your mandatory Docket Number.',
      },
      {
        level: 'Step 2',
        authority: 'Operator Appellate Authority',
        timeline: 'Within 3 months of Step 1 · Disposed in 39 days',
        action: 'Escalate with Docket Number to the circle Appellate Authority listed on your operator’s site.',
      },
      {
        level: 'Step 3',
        authority: 'DoT CPGRAMS / NCH 1915 / Consumer Commission',
        timeline: 'Statutory escalation',
        action: 'File on pgportal.gov.in (Dept of Telecom) or e-Jagriti for deficiency of service.',
      },
    ],
  },
  {
    id: 'realestate',
    shortName: 'Real Estate & RERA',
    fullName: 'Homebuyers, Builders, Delays & Structural Defects',
    regulator: 'State Real Estate Regulatory Authority',
    regulatorAcronym: 'RERA',
    accent: 'saffron',
    headline: 'Delayed flat possession or shrinking carpet area? RERA enforces interest & 5-year defect cover.',
    overview:
      'The Real Estate (Regulation and Development) Act, 2016 transformed homebuyer rights by requiring project registration, carpet-area pricing, 70% escrow fund locking, and guaranteed interest on builder delays.',
    grievancePortalName: 'State RERA Portal & e-Jagriti',
    grievancePortalUrl: 'https://mohua.gov.in',
    helplineNumber: 'State RERA Helpline · 1915 (NCH)',
    monetaryCap: 'Full Refund + Interest + Compensation (No Cap)',
    filingFee: '₹1,000–₹5,000 (State RERA)',
    actsAndRules: [
      {
        name: 'Real Estate (Regulation and Development) Act, 2016 (RERA)',
        citation: 'Act No. 16 of 2016 · Effective May 1, 2017',
        summary: 'Comprehensive statute regulating residential & commercial builders and real estate agents.',
        keyRights: [
          'Section 18: Right to full refund WITH prescribed interest (or monthly delay interest until handover) if builder misses possession date.',
          'Section 14(3): Builder is legally bound to fix any structural defect or workmanship flaw FREE of cost within 30 days for 5 FULL YEARS after possession.',
          'Section 4(2)(l)(D): Builder must deposit 70% of buyer collections in a dedicated escrow account strictly for that project’s construction.',
          'Mandatory Carpet Area sale basis (not opaque "super built-up area").',
        ],
      },
      {
        name: 'Concurrent Remedy under CPA 2019 (Supreme Court Precedent)',
        citation: 'Imperia Structures Ltd. v. Anil Patni (2020)',
        summary: 'Supreme Court affirmed homebuyers can choose EITHER State RERA OR Consumer Commissions under CPA 2019.',
        keyRights: [
          'Homebuyers are statutory "consumers" under CPA 2019 Section 2(7).',
          'You may claim mental agony & legal damages alongside delay interest before State/National Consumer Commissions.',
        ],
      },
    ],
    genZScenarios: [
      'Builder delaying first-home possession by 2+ years while refusing to pay monthly delay interest.',
      'Seepage, cracked walls, or faulty plumbing within 5 years of moving into a newly built flat.',
      'Builder demanding extra hidden charges not included in the RERA-registered Agreement for Sale.',
    ],
    escalationPath: [
      {
        level: 'Step 1',
        authority: 'Written Legal Notice to Developer',
        timeline: '15–30 days cure window',
        action: 'Cite RERA Registration Number, Agreement for Sale clause, and Section 18/14(3) claim.',
      },
      {
        level: 'Step 2',
        authority: 'State RERA Authority / Adjudicating Officer',
        timeline: 'Target disposal within 60 days',
        action: 'File online on your state RERA portal (MahaRERA, UP-RERA, HRERA, RERA Karnataka, etc.).',
      },
      {
        level: 'Step 3',
        authority: 'REAT Appellate Tribunal OR Consumer Commission',
        timeline: 'Appeal within 60 days',
        action: 'Challenge RERA orders at REAT, or opt for CPA 2019 Consumer Commissions directly.',
      },
    ],
  },
  {
    id: 'food',
    shortName: 'Food, MRP & FSSAI',
    fullName: 'Food Safety, Packaged Goods, MRP & Weights',
    regulator: 'FSSAI & Legal Metrology Department',
    regulatorAcronym: 'FSSAI / LM',
    accent: 'emerald',
    headline: 'Overcharged above MRP, fake "healthy" labels, or stale food delivery? Know your food & MRP laws.',
    overview:
      'Every packaged snack, restaurant meal, cloud kitchen order, and weighed product is protected by the Food Safety and Standards Act, 2006 and the Legal Metrology Act, 2009.',
    grievancePortalName: 'FSSAI Food Safety Connect',
    grievancePortalUrl: 'https://foscos.fssai.gov.in',
    helplineNumber: '1800-11-2100 (FSSAI) · 1915 (NCH)',
    monetaryCap: 'Fines up to ₹10 Lakh + Product Recall + Compensation',
    filingFee: '₹0 (Completely Free)',
    actsAndRules: [
      {
        name: 'Food Safety and Standards Act, 2006 & Labelling Regulations, 2020',
        citation: 'Act No. 34 of 2006 · FSSAI Display Norms',
        summary: 'Regulates food hygiene, cloud kitchens, nutritional disclosures, and misleading health claims.',
        keyRights: [
          'Every restaurant and food delivery listing must display a valid 14-digit FSSAI License/Registration Number.',
          'Mandatory Veg (Green) / Non-Veg (Brown) symbols, ingredient list in descending weight order, allergen warnings, and Use-By/Expiry dates.',
          '2024 FSSAI directive bans misleading "100% fruit juice" claims on reconstituted juices and enforces strict protein/health-drink claim scrutiny.',
        ],
      },
      {
        name: 'Legal Metrology Act, 2009 & Packaged Commodities Rules, 2011 (Amended 2022–2024)',
        citation: 'G.S.R. 202(E) & 2022–2024 Amendments',
        summary: 'Enforces strict MRP protection, accurate net weight, and unit sale price transparency.',
        keyRights: [
          'Strictly illegal to charge even ₹1 above printed MRP (inclusive of all taxes) on packaged goods—including at airports, malls, multiplexes, or cooling charges!',
          'Unit Sale Price mandate (e.g., ₹ per gram / ₹ per ml) so buyers can easily spot shrinkflation.',
          'Electronic/e-commerce listings must display all mandatory Legal Metrology declarations before checkout.',
        ],
      },
    ],
    genZScenarios: [
      'Multiplex, café, or corner store charging ₹40 for a ₹20 MRP packaged water bottle ("cooling charge" is illegal).',
      'Cloud kitchen delivering contaminated food or operating without a valid 14-digit FSSAI number.',
      'Packaged beverage claiming "0% sugar / 100% real juice" while listing added sugar/concentrate in ingredients.',
    ],
    escalationPath: [
      {
        level: 'Step 1',
        authority: 'Preserve Evidence (Bill + Packaging + Photos)',
        timeline: 'Immediately',
        action: 'Keep the invoice showing overcharged MRP or photograph batch number, expiry date, and FSSAI license.',
      },
      {
        level: 'Step 2',
        authority: 'Food Safety Connect App / 1800-11-2100 / NCH 1915',
        timeline: 'Instant online ticket',
        action: 'Submit geo-tagged photos to FSSAI (food safety) or State Legal Metrology (MRP/weight violation).',
      },
      {
        level: 'Step 3',
        authority: 'District Consumer Commission (e-Jagriti)',
        timeline: 'Claim compensation',
        action: 'File for unfair trade practice and health hazard compensation.',
      },
    ],
  },
  {
    id: 'aviation',
    shortName: 'Aviation & DGCA',
    fullName: 'Airlines, Flight Delays, Refunds & Lost Baggage',
    regulator: 'Directorate General of Civil Aviation',
    regulatorAcronym: 'DGCA',
    accent: 'cobalt',
    headline: 'Flight cancelled, overbooked, or bag lost? DGCA Passenger Charter guarantees cash compensation.',
    overview:
      'Airlines operating in India must comply with DGCA Civil Aviation Requirements (CAR) Passenger Charter covering refunds, denied boarding payouts, hotel stays for long delays, and baggage liability.',
    grievancePortalName: 'AirSewa Portal & App',
    grievancePortalUrl: 'https://airsewa.gov.in',
    helplineNumber: 'AirSewa Portal · 139 (RailMadad)',
    monetaryCap: 'Up to ₹20,000 Denied Boarding + Full Refund + Baggage Liability',
    filingFee: '₹0 (Completely Free)',
    actsAndRules: [
      {
        name: 'DGCA CAR Section 3, Series M, Part IV (Passenger Charter)',
        citation: 'Issued under Aircraft Rules & Bharatiya Vayuyan Adhiniyam, 2024',
        summary: 'Legally binding passenger compensation charter for every scheduled Indian & international flight departing India.',
        keyRights: [
          '24-Hour Free Look-In: Cancel or amend any ticket within 24 hours of booking with ZERO fee (if departure is at least 7 days away).',
          'Denied Boarding (Overbooking): Up to ₹10,000 (alternate flight within 24h) or ₹20,000 (beyond 24h or no alternate flight) PLUS refund.',
          'Flight Cancellation (<2 weeks notice): Full refund OR alternate flight + ₹5,000 to ₹10,000 compensation based on block time.',
          'Long Delays: Free meals & refreshments (2h+ delay depending on block time) and free hotel accommodation + transfers if delayed >24 hours (or >6 hours for overnight flights).',
          'Refund Timelines: Immediate for cash bookings; within 7 days for credit card; within 14 working days for travel agents (no forcing into credit shells without your consent!).',
        ],
      },
      {
        name: 'Carriage by Air Act, 1972 (Baggage Liability)',
        citation: 'Domestic & Montreal Convention Rules',
        summary: 'Sets minimum statutory compensation for lost, delayed, or damaged checked-in baggage.',
        keyRights: [
          'Domestic flights: Statutory liability up to ₹20,000 per passenger for lost/damaged baggage (higher on international Montreal Convention routes).',
          'Always file a Property Irregularity Report (PIR) at the airport counter BEFORE exiting the arrival hall.',
        ],
      },
    ],
    genZScenarios: [
      'Airline forcing your cancelled ticket refund into a "voucher / credit shell" instead of bank refund.',
      'Bumped off an overbooked flight at the gate — demand statutory DGCA cash compensation up to ₹20,000.',
      'Wrong name spelling spotted 2 hours after booking — free correction within 24 hours under DGCA Charter.',
    ],
    escalationPath: [
      {
        level: 'Step 1',
        authority: 'Airline Nodal Officer / Appellate Authority',
        timeline: 'Cite DGCA CAR Sec 3 Series M Part IV',
        action: 'Raise written claim citing PNR, boarding pass, and PIR (for baggage).',
      },
      {
        level: 'Step 2',
        authority: 'MoCA AirSewa Portal (airsewa.gov.in)',
        timeline: 'Tracked directly by Aviation Ministry',
        action: 'Lodge grievance on AirSewa app/portal with PNR and delay/cancellation proof.',
      },
      {
        level: 'Step 3',
        authority: 'Consumer Commission (e-Jagriti)',
        timeline: 'Deficiency in service + harassment damages',
        action: 'Claim additional consequential losses (missed hotel/connecting flights) under CPA 2019.',
      },
    ],
  },
  {
    id: 'markets',
    shortName: 'Markets, SEBI & Gold',
    fullName: 'Stock Brokers, Mutual Funds, Finfluencers & Gold Hallmarking',
    regulator: 'SEBI & Bureau of Indian Standards',
    regulatorAcronym: 'SEBI / BIS',
    accent: 'berry',
    headline: 'Trading app glitch, unregistered finfluencer scam, or fake gold purity? SEBI & BIS protect you.',
    overview:
      'Young investors using stock brokers, mutual fund platforms, and demat apps are safeguarded by SEBI SCORES 2.0 and SMART ODR, while jewellery buyers are protected by mandatory BIS 6-digit HUID gold hallmarking.',
    grievancePortalName: 'SEBI SCORES 2.0 & SMART ODR',
    grievancePortalUrl: 'https://scores.sebi.gov.in',
    helplineNumber: '1800-22-7575 (SEBI) · BIS Care App',
    monetaryCap: 'Conciliation & Online Arbitration via SMART ODR',
    filingFee: '₹0 on SCORES 2.0',
    actsAndRules: [
      {
        name: 'SEBI Act, 1992 · SCORES 2.0 & SMART ODR Portal',
        citation: 'SEBI Master Circular on ODR · 2023–2024',
        summary: 'Digital two-level grievance resolution and online arbitration for stockbrokers, AMCs, depositories, and investment advisers.',
        keyRights: [
          'SCORES 2.0 enforces a strict 21-calendar-day response deadline for regulated market entities.',
          'SMART ODR (smartodr.in) offers time-bound online conciliation and arbitration for disputed broker losses, unauthorized trades, or platform glitches.',
          'SEBI Finfluencer Regulations (2024): Regulated entities cannot associate with unregistered financial influencers promising guaranteed returns.',
        ],
      },
      {
        name: 'BIS Act, 2016 & Hallmarking of Gold Jewellery Order, 2020',
        citation: 'Mandatory 6-Digit HUID Code',
        summary: 'Makes 6-digit alphanumeric Hallmark Unique Identification (HUID) mandatory for gold jewellery across notified districts.',
        keyRights: [
          'Verify purity (14K, 18K, 22K), jeweller name, and Assaying Centre instantly by entering the 6-digit HUID in the free BIS Care App.',
          'If hallmarked jewellery tests below declared purity, the consumer is entitled to compensation equal to TWICE the difference in value plus testing charges!',
        ],
      },
    ],
    genZScenarios: [
      'Stockbroker app freezing during expiry/market hours causing order execution loss (file via SCORES 2.0 + SMART ODR).',
      'Telegram/Instagram "finfluencer" selling paid F&O tips without SEBI Research Analyst registration.',
      'Jeweller selling gold without 6-digit HUID or charging 22K rates for 18K purity — verify live on BIS Care App.',
    ],
    escalationPath: [
      {
        level: 'Step 1',
        authority: 'Broker / AMC Grievance Officer (or Jeweller)',
        timeline: '21 days max',
        action: 'Raise ticket with order logs, contract notes, or HUID invoice.',
      },
      {
        level: 'Step 2',
        authority: 'SEBI SCORES 2.0 (scores.sebi.gov.in) / BIS Care App',
        timeline: 'Auto-routed to Exchange / Regulator',
        action: 'File digitally with SEBI or submit purity complaint on BIS Care App.',
      },
      {
        level: 'Step 3',
        authority: 'SMART ODR (smartodr.in) / Consumer Commission',
        timeline: 'Online Conciliation & Arbitration',
        action: 'Initiate fast online arbitration for financial restitution.',
      },
    ],
  },
];

export const NATIONAL_HELPLINES: NationalHelpline[] = [
  {
    name: 'National Consumer Helpline (NCH)',
    number: '1915',
    portalLabel: 'consumerhelpline.gov.in',
    portalUrl: 'https://consumerhelpline.gov.in',
    scope: 'All consumer complaints, e-commerce, dark patterns, MRP, service charge, and pre-litigation brand convergence. Also on WhatsApp: 8800001915.',
    availability: '24×7 Portal & WhatsApp · Call 8 AM – 8 PM',
    accent: 'saffron',
  },
  {
    name: 'e-Jagriti (Consumer Courts e-Filing)',
    number: 'Online Filing',
    portalLabel: 'e-jagriti.gov.in',
    portalUrl: 'https://e-jagriti.gov.in',
    scope: 'Official unified portal (replacing E-Daakhil/CONFONET) to file formal legal complaints before District, State, and National Consumer Commissions.',
    availability: '24×7 Digital Filing · ₹0 Fee up to ₹5 Lakh',
    accent: 'emerald',
  },
  {
    name: 'IRDAI Bima Bharosa & Ombudsman',
    number: '155255',
    portalLabel: 'bimabharosa.irdai.gov.in',
    portalUrl: 'https://bimabharosa.irdai.gov.in',
    scope: 'Health, life, motor, travel insurance claim delays, cashless denials, and mis-selling. Ombudsman portal: cioins.co.in (Free up to ₹50 Lakh).',
    availability: 'Toll-Free 1800-4254-732 · Online 24×7',
    accent: 'cobalt',
  },
  {
    name: 'RBI Integrated Ombudsman (CMS)',
    number: '14448',
    portalLabel: 'cms.rbi.org.in',
    portalUrl: 'https://cms.rbi.org.in',
    scope: 'Bank disputes, failed UPI/ATM reversals, credit card penalties, CIBIL corrections, and harassing NBFC/digital loan apps.',
    availability: 'Mon–Sat 9:30 AM – 5:15 PM · Portal 24×7',
    accent: 'saffron',
  },
  {
    name: 'National Cyber Crime Helpline',
    number: '1930',
    portalLabel: 'cybercrime.gov.in',
    portalUrl: 'https://cybercrime.gov.in',
    scope: 'Immediate freeze of fraudulent UPI, phishing, fake customer care, and online payment scams (Golden Hour reporting).',
    availability: '24×7 Emergency Freeze',
    accent: 'berry',
  },
  {
    name: 'Jago Grahak Jago Official Portal',
    number: 'DoCA Archive',
    portalLabel: 'jagograhakjago.gov.in',
    portalUrl: 'https://jagograhakjago.gov.in',
    scope: 'Department of Consumer Affairs official awareness portal, gazette notifications, consumer advisories, and public campaigns.',
    availability: 'Official Govt. of India Resource',
    accent: 'cobalt',
  },
];
