import { useEffect, useState } from 'react';
import Navbar, { type ActiveTab } from './components/Navbar';
import HeroSection from './components/HeroSection';
import CpaArchive from './components/CpaArchive';
import ServicesMenu from './components/ServicesMenu';
import ConsumerToolkit from './components/ConsumerToolkit';
import HelplinesDirectory from './components/HelplinesDirectory';
import BlogPage from './components/BlogPage';

const BOOKMARK_STORAGE_KEY = 'jgjsadahaq_saved_statutes_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [selectedSectorId, setSelectedSectorId] = useState<string>('insurance');
  const [toolkitSubTab, setToolkitSubTab] = useState<'calculator' | 'drafter' | 'dark-patterns'>('calculator');
  const [draftSectorPreset, setDraftSectorPreset] = useState<string | undefined>(undefined);

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(BOOKMARK_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : ['rule-jurisdiction-2021', 'ccpa-dark-patterns-2023'];
    } catch {
      return ['rule-jurisdiction-2021', 'ccpa-dark-patterns-2023'];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(BOOKMARK_STORAGE_KEY, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarks]);

  const handleNavigate = (tab: ActiveTab, sectorId?: string) => {
    if (sectorId) {
      setSelectedSectorId(sectorId);
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDraftForSector = (sectorId: string) => {
    const mapped =
      sectorId === 'insurance' ||
      sectorId === 'ecommerce' ||
      sectorId === 'banking' ||
      sectorId === 'aviation'
        ? sectorId
        : 'ecommerce';
    setDraftSectorPreset(mapped);
    setToolkitSubTab('drafter');
    setActiveTab('toolkit');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleBookmark = (id: string) => {
    setBookmarks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#111318]">
      <Navbar activeTab={activeTab} onNavigate={(tab) => handleNavigate(tab)} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-24 md:pb-16">
        {activeTab === 'home' && <HeroSection onNavigate={handleNavigate} />}

        {activeTab === 'cpa' && (
          <CpaArchive
            bookmarks={bookmarks}
            onToggleBookmark={handleToggleBookmark}
          />
        )}

        {activeTab === 'services' && (
          <ServicesMenu
            selectedSectorId={selectedSectorId}
            onSelectSector={setSelectedSectorId}
            onDraftForSector={handleDraftForSector}
          />
        )}

        {activeTab === 'toolkit' && (
          <ConsumerToolkit
            initialSubTab={toolkitSubTab}
            initialSectorPreset={draftSectorPreset}
          />
        )}

        {activeTab === 'helplines' && <HelplinesDirectory />}

        {activeTab === 'blog' && <BlogPage />}
      </main>

      {/* Clean Institutional Footer */}
      <footer className="border-t border-zinc-200 bg-white pb-20 md:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <p className="font-display text-base font-extrabold text-[#111318]">
              jagograhakjago.sadahaq.org
            </p>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Public consumer-rights educational reference by SadaHaq, modeled on India’s Jago Grahak Jago awareness movement and official statutory notifications. For official filings, always use Government of India portals linked below.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-zinc-600">
            <a
              href="https://jagograhakjago.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#EA580C] transition-colors"
            >
              jagograhakjago.gov.in
            </a>
            <a
              href="https://consumeraffairs.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#EA580C] transition-colors"
            >
              consumeraffairs.gov.in
            </a>
            <a
              href="https://e-jagriti.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#EA580C] transition-colors"
            >
              e-jagriti.gov.in
            </a>
            <a
              href="https://bimabharosa.irdai.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#2563EB] transition-colors"
            >
              bimabharosa.irdai.gov.in
            </a>
            <a
              href="https://cms.rbi.org.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#EA580C] transition-colors"
            >
              cms.rbi.org.in
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
