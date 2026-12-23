import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';

type MagnetProps = {
  children: ReactNode;
  /** How far outside the element (px) the cursor still pulls it. */
  padding?: number;
  /** Higher = weaker pull. The offset is divided by this. */
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
  className?: string;
};

export default function Magnet({
  children,
  padding = 100,
  strength = 2,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.6s ease-in-out',
  className,
}: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ active: false, x: 0, y: 0 });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;

    const onMove = (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      // Measure the outer wrapper, which never moves, so the pull is stable.
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const inside = Math.abs(dx) < r.width / 2 + padding && Math.abs(dy) < r.height / 2 + padding;

      if (inside) setState({ active: true, x: dx / strength, y: dy / strength });
      // Skip the re-render when we were already at rest.
      else setState((prev) => (prev.active ? { active: false, x: 0, y: 0 } : prev));
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [padding, strength, reduce]);

  return (
    <div ref={ref} className={className}>
      <div
        style={{
          transform: `translate3d(${state.x}px, ${state.y}px, 0)`,
          transition: state.active ? activeTransition : inactiveTransition,
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </div>
  );
}
