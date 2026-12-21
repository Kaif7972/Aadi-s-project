import type { CSSProperties } from 'react';

interface PetalBurstProps {
  active: boolean;
}

const PETALS = [
  { left: '8%', delay: '0s', dur: '1.8s', drift: '26px', color: '#E99D72', size: 12 },
  { left: '19%', delay: '0.12s', dur: '2.1s', drift: '-22px', color: '#E7BA56', size: 10 },
  { left: '31%', delay: '0.05s', dur: '1.9s', drift: '18px', color: '#D96846', size: 13 },
  { left: '43%', delay: '0.18s', dur: '2.2s', drift: '-30px', color: '#F0C86B', size: 11 },
  { left: '54%', delay: '0.08s', dur: '1.85s', drift: '24px', color: '#E99D72', size: 12 },
  { left: '66%', delay: '0.14s', dur: '2.05s', drift: '-18px', color: '#C98E1F', size: 10 },
  { left: '78%', delay: '0.02s', dur: '1.95s', drift: '22px', color: '#D96846', size: 12 },
  { left: '89%', delay: '0.16s', dur: '2.15s', drift: '-26px', color: '#F0C86B', size: 11 },
];

export function PetalBurst({ active }: PetalBurstProps) {
  if (!active) return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-80 overflow-hidden"
      aria-hidden="true"
    >
      {PETALS.map((petal, idx) => {
        const style = {
          left: petal.left,
          width: `${petal.size}px`,
          height: `${petal.size * 1.5}px`,
          backgroundColor: petal.color,
          '--drift-x': petal.drift,
          '--petal-dur': petal.dur,
          '--petal-delay': petal.delay,
        } as CSSProperties;

        return (
          <span
            key={idx}
            className="animate-petal absolute top-0 rounded-tl-full rounded-br-full opacity-0"
            style={style}
          />
        );
      })}
    </div>
  );
}
