import { useId } from 'react';

export default function GoldCurvesBg({ variant = 'default' }) {
  const uid = useId().replace(/:/g, '');
  const arcFill = `arcFill-${uid}`;
  const arcRim = `arcRim-${uid}`;
  const bottomGlow = `bottomGlow-${uid}`;
  const bottomLine = `bottomLine-${uid}`;

  // Adjust arc placement subtly per section height without changing the design language
  const arcPath =
    variant === 'footer'
      ? 'M 280 0 C 370 190, 445 430, 470 760 L 0 760 L 0 0 Z'
      : variant === 'horizon'
      ? 'M 320 0 C 420 220, 500 470, 535 760 L 0 760 L 0 0 Z'
      : 'M 340 0 C 445 215, 520 465, 550 760 L 0 760 L 0 0 Z';

  const rimPath =
    variant === 'footer'
      ? 'M 280 0 C 370 190, 445 430, 470 760'
      : variant === 'horizon'
      ? 'M 320 0 C 420 220, 500 470, 535 760'
      : 'M 340 0 C 445 215, 520 465, 550 760';

  return (
    <svg
      className="gold-curves-bg"
      viewBox="0 0 1440 760"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={arcFill} cx="62%" cy="52%" r="70%">
          <stop offset="0%" stopColor="#2A2620" stopOpacity="0.62" />
          <stop offset="55%" stopColor="#1D1B17" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#141412" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={arcRim} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#B89B72" stopOpacity="0.06" />
          <stop offset="48%" stopColor="#B89B72" stopOpacity="0.28" />
          <stop offset="88%" stopColor="#C9A36B" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#B89B72" stopOpacity="0.12" />
        </linearGradient>

        <radialGradient id={bottomGlow} cx="35%" cy="100%" r="45%">
          <stop offset="0%" stopColor="#B89B72" stopOpacity="0.16" />
          <stop offset="60%" stopColor="#8C6E45" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#141412" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={bottomLine} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#B89B72" stopOpacity="0.02" />
          <stop offset="22%" stopColor="#B89B72" stopOpacity="0.34" />
          <stop offset="42%" stopColor="#D4BA93" stopOpacity="0.52" />
          <stop offset="68%" stopColor="#B89B72" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#B89B72" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      {/* Soft warm bronze ambient reflection where arc meets bottom edge */}
      <rect x="0" y="380" width="1440" height="380" fill={`url(#${bottomGlow})`} />

      {/* Single large sweeping architectural arc */}
      <path d={arcPath} fill={`url(#${arcFill})`} />
      <path d={rimPath} stroke={`url(#${arcRim})`} strokeWidth="1" />

      {/* Extremely thin champagne-gold horizontal detailing along bottom edge */}
      <line
        x1="0"
        y1="758.5"
        x2="1440"
        y2="758.5"
        stroke={`url(#${bottomLine})`}
        strokeWidth="1"
      />
    </svg>
  );
}
