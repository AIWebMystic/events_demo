import { useEffect, useState } from 'react';
import type { SectionId } from './data/siteConfig';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';

const SECTION_IDS: SectionId[] = ['home', 'services', 'about', 'gallery', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [inquiryTopic, setInquiryTopic] = useState<string | undefined>(undefined);

  // Track active section while user scrolls down the single-page website
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id as SectionId;
          if (SECTION_IDS.includes(id)) {
            setActiveSection(id);
          }
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.05, 0.2, 0.5],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  function handleScrollTo(section: SectionId, topic?: string) {
    if (topic) {
      setInquiryTopic(topic);
    }
    setActiveSection(section);
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFBF8] text-[#231116]">
      <Navbar activeSection={activeSection} onScrollTo={(sec) => handleScrollTo(sec)} />

      <main className="flex-1">
        <HomePage onScrollTo={handleScrollTo} />
        <ServicesPage onScrollTo={handleScrollTo} />
        <AboutPage onScrollTo={(sec) => handleScrollTo(sec)} />
        <GalleryPage />
        <ContactPage initialTopic={inquiryTopic} />
      </main>

      <Footer onScrollTo={(sec) => handleScrollTo(sec)} />
      <WhatsAppWidget />
    </div>
  );
}
