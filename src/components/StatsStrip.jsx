import { useRef } from 'react';
import { Building2, Compass, ShieldCheck, Calculator } from 'lucide-react';
import { useCardReveal } from '../hooks/useCardReveal';

const PROJECT_HIGHLIGHTS = [
  {
    icon: Building2,
    title: 'Curated Residences',
    desc: 'Villas, Penthouses & Sky Homes',
  },
  {
    icon: Compass,
    title: 'Architectural Curation',
    desc: 'Design-led living spaces',
  },
  {
    icon: ShieldCheck,
    title: 'Private Advisory',
    desc: 'Discreet & by appointment',
  },
  {
    icon: Calculator,
    title: 'Financial Planning',
    desc: 'Transparent EMI & loan guidance',
  },
];

export default function StatsStrip() {
  const gridRef = useRef(null);
  useCardReveal(gridRef, '.stat-item');

  return (
    <section className="stats-strip">
      <div className="container">
        <div className="stats-grid" ref={gridRef}>
          {PROJECT_HIGHLIGHTS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="stat-item">
              <div className="stat-item__icon">
                <Icon size={20} strokeWidth={1.6} />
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
