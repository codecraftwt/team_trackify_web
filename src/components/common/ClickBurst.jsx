import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

const PUBLIC_PATHS = [
  '/',
  '/about',
  '/pricing',
  '/contact',
  '/contact-us',
  '/privacy-policy',
  '/privacypolicy',
];
const LINE_COUNT = 8;
const BURST_DURATION_MS = 400;
const MAX_BURSTS = 6;
const LINE_COLORS = ['#CEA72C', '#B088C7'];
const LINES = Array.from({ length: LINE_COUNT }, (_, i) => ({
  angle: (i * 360) / LINE_COUNT,
  color: LINE_COLORS[i % LINE_COLORS.length],
}));

/**
 * Global radial line-burst effect rendered at the pointer position on click/tap
 * on public pages only. Uses alternating theme colors and respects prefers-reduced-motion.
 */
export default function ClickBurst() {
  const location = useLocation();
  const isPublicPage = PUBLIC_PATHS.includes(location.pathname.toLowerCase());
  const [bursts, setBursts] = useState([]);
  const nextIdRef = useRef(0);
  const timersRef = useRef(new Map());

  useEffect(() => {
    if (!isPublicPage) {
      timersRef.current.forEach((timer) => window.clearTimeout(timer));
      timersRef.current.clear();
      setBursts([]);
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const handlePointerDown = (event) => {
      if (mediaQuery.matches) return;
      if (event.pointerType === 'mouse' && event.button !== 0) return;

      const id = ++nextIdRef.current;
      const burst = { id, x: event.clientX, y: event.clientY };

      setBursts((prev) => [...prev.slice(-(MAX_BURSTS - 1)), burst]);

      const timer = window.setTimeout(() => {
        timersRef.current.delete(id);
        setBursts((prev) => prev.filter((item) => item.id !== id));
      }, BURST_DURATION_MS);

      timersRef.current.set(id, timer);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      timersRef.current.forEach((timer) => window.clearTimeout(timer));
      timersRef.current.clear();
    };
  }, [isPublicPage]);

  if (!isPublicPage || bursts.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden"
    >
      {bursts.map((burst) => (
        <div
          key={burst.id}
          className="fixed"
          style={{
            left: burst.x,
            top: burst.y,
            width: 0,
            height: 0,
          }}
        >
          {LINES.map(({ angle, color }) => (
            <span
              key={angle}
              className="absolute left-0 top-0"
              style={{ transform: `rotate(${angle}deg)` }}
            >
              <span
                className="click-burst-line"
                style={{
                  backgroundColor: color,
                  boxShadow: `0 0 4px ${color}59`,
                }}
              />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
