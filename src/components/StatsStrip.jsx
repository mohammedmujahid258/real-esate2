import { useRef } from 'react';
import { Layers, Gem, Leaf, BarChart2 } from 'lucide-react';
import { useCardReveal } from '../hooks/useCardReveal';
import GoldCurvesBg from './GoldCurvesBg';

const PROJECT_HIGHLIGHTS = [
  {
    icon: Layers,
    title: 'Verified Residences',
    desc: 'Legal, RERA & Title Verified',
  },
  {
    icon: Gem,
    title: 'Architectural Curation',
    desc: 'Design-led living spaces',
  },
  {
    icon: Leaf,
    title: 'Private Advisory',
    desc: 'Discreet & Personalized',
  },
  {
    icon: BarChart2,
    title: 'Financial Planning',
    desc: 'Mortgage, EMI & Wealth Guidance',
  },
];

export default function StatsStrip() {
  const gridRef = useRef(null);
  useCardReveal(gridRef, '.stat-item');

  return (
    <section className="stats-strip">
      <GoldCurvesBg variant="horizon" />
      <div className="container dark-sec-inner">
        <div className="stats-grid" ref={gridRef}>
          {PROJECT_HIGHLIGHTS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="stat-item">
              <div className="stat-item__icon">
                <Icon size={22} strokeWidth={1.6} />
              </div>
              <div className="stat-item__copy">
                <div className="stat-item__value">{title}</div>
                <div className="stat-item__label">{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
