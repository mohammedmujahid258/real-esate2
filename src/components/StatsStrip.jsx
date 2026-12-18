import { useRef } from 'react';
import { STATS } from '../data/properties';
import { useCardReveal } from '../hooks/useCardReveal';

export default function StatsStrip() {
  const gridRef = useRef(null);
  useCardReveal(gridRef, '.stat-item');

  return (
    <section className="stats-strip">
      <div className="container">
        <div className="stats-grid" ref={gridRef}>
          {STATS.map((stat) => (
            <div key={stat.label} className="stat-item">
              <div className="stat-item__value">{stat.value}</div>
              <div className="stat-item__label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
