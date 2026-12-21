import { useState, useRef, useCallback, useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROPERTIES } from './data/properties';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsStrip from './components/StatsStrip';
import FeaturedProperties from './components/FeaturedProperties';
import ArchitecturalCarousel from './components/ArchitecturalCarousel';
import Neighborhoods from './components/Neighborhoods';
import EmiCalculator from './components/EmiCalculator';
import Testimonials from './components/Testimonials';
import ConsultationAndFooter from './components/ConsultationAndFooter';
import PropertyModal from './components/PropertyModal';
import Toast from './components/Toast';

export default function App() {
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [selectedResidence, setSelectedResidence] = useState(PROPERTIES[0]);
  const [toast, setToast] = useState({
    visible: false,
    title: 'Request Confirmed',
    desc: 'Our advisor will contact you shortly.',
  });
  const toastTimer = useRef(null);

  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    return () => window.removeEventListener('load', onLoad);
  }, []);

  const showToast = useCallback((title, desc) => {
    setToast({ visible: true, title, desc });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 4500);
  }, []);

  const handleSelectCity = (city) => {
    const matchIdx = PROPERTIES.findIndex((p) => p.city === city);
    if (matchIdx !== -1) {
      setSpotlightIndex(matchIdx % 3);
    }
    const el = document.getElementById('properties');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectResidence = useCallback((property, idx) => {
    setSpotlightIndex(idx);
    setSelectedResidence(property);
    const el = document.getElementById('consultation');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleModalInquiry = (title) => {
    setSelectedProperty(null);
    showToast(
      'Viewing Requested',
      `Our advisor will call you to arrange a tour of ${title}.`
    );
  };

  return (
    <div className="app-shell">
      <Navbar onResetFilter={() => setSpotlightIndex(0)} />
      <main>
        <Hero />
        <StatsStrip />
        <FeaturedProperties
          properties={PROPERTIES}
          spotlightIndex={spotlightIndex}
          onChangeSpotlight={setSpotlightIndex}
          onSelectResidence={handleSelectResidence}
          onOpenModal={setSelectedProperty}
        />
        <ArchitecturalCarousel onOpenModal={setSelectedProperty} />
        <Neighborhoods onSelectCity={handleSelectCity} />
        <EmiCalculator />
        <Testimonials />
        <ConsultationAndFooter
          selectedResidence={selectedResidence}
          onShowToast={showToast}
        />
      </main>
      <PropertyModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
        onSubmitInquiry={handleModalInquiry}
      />
      <Toast toast={toast} />
    </div>
  );
}
