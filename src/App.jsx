import { useState, useMemo, useRef, useCallback, useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROPERTIES } from './data/properties';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsStrip from './components/StatsStrip';
import FeaturedProperties from './components/FeaturedProperties';
import WhyAurelia from './components/WhyAurelia';
import Neighborhoods from './components/Neighborhoods';
import EmiCalculator from './components/EmiCalculator';
import Testimonials from './components/Testimonials';
import ConsultationAndFooter from './components/ConsultationAndFooter';
import PropertyModal from './components/PropertyModal';
import Toast from './components/Toast';

export default function App() {
  const [activeType, setActiveType] = useState('All');
  const [activeCity, setActiveCity] = useState('All');
  const [activeBudget, setActiveBudget] = useState('All');
  const [selectedProperty, setSelectedProperty] = useState(null);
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

  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter((p) => {
      const matchType = activeType === 'All' || p.type === activeType;
      const matchCity = activeCity === 'All' || p.city === activeCity;
      let matchBudget = true;
      if (activeBudget === '5') matchBudget = p.priceCr <= 5;
      else if (activeBudget === '10')
        matchBudget = p.priceCr > 5 && p.priceCr <= 10;
      else if (activeBudget === '20') matchBudget = p.priceCr > 10;
      return matchType && matchCity && matchBudget;
    });
  }, [activeType, activeCity, activeBudget]);

  const scrollToProperties = () => {
    const el = document.getElementById('properties');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSearch = ({ location, type, budget }) => {
    setActiveCity(location);
    setActiveType(type);
    setActiveBudget(budget);
    scrollToProperties();
  };

  const handleSelectCity = (city) => {
    setActiveCity(city);
    setActiveBudget('All');
    setActiveType('All');
    scrollToProperties();
  };

  const handleResetFilters = () => {
    setActiveType('All');
    setActiveCity('All');
    setActiveBudget('All');
  };

  const handleModalInquiry = (title) => {
    setSelectedProperty(null);
    showToast(
      'Viewing Requested',
      `Our advisor will call you to arrange a tour of ${title}.`
    );
  };

  return (
    <div className="app-shell">
      <Navbar onResetFilter={() => setActiveType('All')} />
      <main>
        <Hero />
        <StatsStrip />
        <FeaturedProperties
          properties={filteredProperties}
          allProperties={PROPERTIES}
          activeType={activeType}
          activeCity={activeCity}
          activeBudget={activeBudget}
          onSelectType={setActiveType}
          onResetFilters={handleResetFilters}
          onOpenModal={setSelectedProperty}
        />
        <WhyAurelia />
        <Neighborhoods onSelectCity={handleSelectCity} />
        <EmiCalculator />
        <Testimonials />
        <ConsultationAndFooter onShowToast={showToast} />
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
