import { useState } from 'react';
import { APP_CONFIG } from './config/appConfig';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FeaturesSection } from './components/FeaturesSection';
import { LibraryShowcase } from './components/LibraryShowcase';
import { SourcesExplorer } from './components/SourcesExplorer';
import { InstallSection } from './components/InstallSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { DownloadModal } from './components/DownloadModal';

export default function App() {
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);

  const handleDownloadClick = () => {
    const isTemplate = APP_CONFIG.apkDownloadUrl.includes('YOUR_USERNAME');
    if (isTemplate) {
      setDownloadModalOpen(true);
      return;
    }

    const link = document.createElement('a');
    link.href = APP_CONFIG.apkDownloadUrl;
    link.rel = 'noopener noreferrer';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#07090E] text-[#F4F5F7]">
      <Header />
      <main>
        <HeroSection onDownloadClick={handleDownloadClick} />
        <FeaturesSection />
        <LibraryShowcase />
        <SourcesExplorer />
        <InstallSection onDownloadClick={handleDownloadClick} />
        <FaqSection />
      </main>
      <Footer />
      <DownloadModal
        open={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
      />
    </div>
  );
}
