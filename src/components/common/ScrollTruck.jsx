import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollTruck() {
  const { pathname } = useLocation();
  const truckRef = useRef(null);
  const trailRef = useRef(null);
  const wheel1Ref = useRef(null);
  const wheel2Ref = useRef(null);
  const wheel3Ref = useRef(null);
  const bodyRef = useRef(null);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let lastY = window.scrollY;
    let dir = 1; // 1 = scrolling down (right), -1 = scrolling up (left)
    let rafId = null;
    let currentP = 0;

    const getScrollProgress = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      return Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    let targetP = getScrollProgress();

    const update = () => {
      currentP += (targetP - currentP) * 0.16;
      const vw = window.innerWidth;
      const truckWidth = 76;
      const x = currentP * Math.max(0, vw - truckWidth - 24) + 12;
      const wheelRot = currentP * 1440; // 4 full rotations across page

      if (truckRef.current) {
        truckRef.current.style.transform = `translate3d(${x}px, 0, 0)`;
      }
      if (bodyRef.current) {
        bodyRef.current.style.transform = `scaleX(${dir})`;
      }
      if (trailRef.current) {
        trailRef.current.style.width = `${Math.max(0, x + 16)}px`;
      }
      [wheel1Ref, wheel2Ref, wheel3Ref].forEach((w) => {
        if (w.current) {
          w.current.style.transform = `rotate(${wheelRot}deg)`;
        }
      });

      if (Math.abs(targetP - currentP) > 0.0005) {
        rafId = requestAnimationFrame(update);
      } else {
        rafId = null;
      }
    };

    const onScroll = () => {
      const y = window.scrollY;
      if (y > lastY + 1) dir = 1;
      else if (y < lastY - 1) dir = -1;
      lastY = y;
      targetP = getScrollProgress();
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    // Initial position
    targetP = getScrollProgress();
    currentP = targetP;
    update();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  return (
    <div
      className="fixed bottom-0 left-0 right-0 h-8 pointer-events-none z-40 select-none"
      aria-hidden="true"
    >
      {/* Subtle road line */}
      <div className="absolute bottom-1 left-0 right-0 h-[2px] bg-[#534360]/20" />
      {/* Glowing GPS trail behind the truck */}
      <div
        ref={trailRef}
        className="absolute bottom-1 left-0 h-[3px] rounded-r-full"
        style={{
          width: '16px',
          background: 'linear-gradient(90deg, rgba(206,167,44,0.2) 0%, #CEA72C 70%, #EDE0FF 100%)',
          boxShadow: '0 0 8px rgba(206, 167, 44, 0.55)',
        }}
      />

      {/* Scroll-driven semi-truck */}
      <div
        ref={truckRef}
        className="absolute bottom-1.5 left-0 will-change-transform"
        style={{ transform: 'translate3d(12px, 0, 0)' }}
      >
        <div
          ref={bodyRef}
          className="transition-transform duration-200 ease-out"
          style={{ transformOrigin: 'center center' }}
        >
          <svg width="76" height="30" viewBox="0 0 76 30" fill="none">
            {/* Trailer */}
            <rect
              x="2"
              y="4"
              width="44"
              height="18"
              rx="2.5"
              fill="#3B2D46"
              stroke="#EDE0FF"
              strokeWidth="1"
            />
            <line x1="12" y1="7" x2="12" y2="19" stroke="#6E5B82" strokeWidth="1.2" />
            <line x1="22" y1="7" x2="22" y2="19" stroke="#6E5B82" strokeWidth="1.2" />
            <line x1="32" y1="7" x2="32" y2="19" stroke="#6E5B82" strokeWidth="1.2" />
            {/* Gold stripe */}
            <rect x="3" y="18" width="42" height="2" fill="#CEA72C" />

            {/* Hitch */}
            <rect x="46" y="18" width="5" height="3" fill="#1A161D" />

            {/* Cab */}
            <path
              d="M49 8 C49 6.5 50 5.5 51.5 5.5 L62 5.5 C64 5.5 66 7 67.5 10 L71.5 13 C73 14 73.5 15.5 73.5 17.5 L73.5 21 C73.5 21.8 72.8 22.5 72 22.5 L49 22.5 Z"
              fill="#534360"
              stroke="#EDE0FF"
              strokeWidth="1"
            />
            {/* Windshield */}
            <path
              d="M58 8 L63.5 8 L67.5 12.5 L58 12.5 Z"
              fill="#EDE0FF"
              opacity="0.85"
            />
            {/* Headlight & Taillight */}
            <circle cx="72" cy="18.5" r="1.6" fill="#CEA72C" />
            <rect x="1.5" y="16" width="1.8" height="3.5" rx="0.6" fill="#EF4444" />

            {/* Live GPS beacon on cab roof */}
            <circle cx="56" cy="3.5" r="2.2" fill="#22C55E" />

            {/* Rotating Wheels */}
            <g ref={wheel1Ref} style={{ transformOrigin: '13px 23px' }}>
              <circle cx="13" cy="23" r="4.2" fill="#1A161D" stroke="#EDE0FF" strokeWidth="1" />
              <circle cx="13" cy="23" r="1.6" fill="#CEA72C" />
              <line x1="13" y1="19.5" x2="13" y2="26.5" stroke="#6E5B82" strokeWidth="0.9" />
            </g>
            <g ref={wheel2Ref} style={{ transformOrigin: '36px 23px' }}>
              <circle cx="36" cy="23" r="4.2" fill="#1A161D" stroke="#EDE0FF" strokeWidth="1" />
              <circle cx="36" cy="23" r="1.6" fill="#CEA72C" />
              <line x1="36" y1="19.5" x2="36" y2="26.5" stroke="#6E5B82" strokeWidth="0.9" />
            </g>
            <g ref={wheel3Ref} style={{ transformOrigin: '62px 23px' }}>
              <circle cx="62" cy="23" r="4.2" fill="#1A161D" stroke="#EDE0FF" strokeWidth="1" />
              <circle cx="62" cy="23" r="1.6" fill="#CEA72C" />
              <line x1="62" y1="19.5" x2="62" y2="26.5" stroke="#6E5B82" strokeWidth="0.9" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
