import { useState } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StorySection } from './components/StorySection';
import { CompendiumSection } from './components/CompendiumSection';
import { WorldBossSection } from './components/WorldBossSection';
import { ProgressionSection } from './components/ProgressionSection';
import { GallerySection } from './components/GallerySection';
import { SpecsAndFooter } from './components/SpecsAndFooter';
import { DownloadModal } from './components/DownloadModal';
import { BackToTop } from './components/BackToTop';

export default function App() {
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#08080C] text-[#F3EFE6]">
        <Navbar onDownloadClick={() => setDownloadModalOpen(true)} />
        <main>
          <HeroSection onDownloadClick={() => setDownloadModalOpen(true)} />
          <StorySection />
          <CompendiumSection />
          <WorldBossSection />
          <ProgressionSection />
          <GallerySection />
          <SpecsAndFooter onDownloadClick={() => setDownloadModalOpen(true)} />
        </main>
        <BackToTop />
        <DownloadModal
          open={downloadModalOpen}
          onClose={() => setDownloadModalOpen(false)}
        />
      </div>
    </LanguageProvider>
  );
}
