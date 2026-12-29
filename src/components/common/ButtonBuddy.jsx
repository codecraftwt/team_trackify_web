import { useEffect, useRef, useState } from 'react';

export default function ButtonBuddy() {
  const [phase, setPhase] = useState('sit'); // 'sit' | 'walkRight' | 'wave' | 'walkLeft' | 'fall' | 'grab' | 'climb'
  const [posX, setPosX] = useState(14);
  const [reducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const timersRef = useRef([]);

  const clearAllTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => {
    if (reducedMotion) return;
    if (phase === 'fall' || phase === 'grab' || phase === 'climb') return;

    const nextMap = {
      sit: { next: 'walkRight', ms: 3800, x: 112 },
      walkRight: { next: 'wave', ms: 2300, x: 112 },
      wave: { next: 'walkLeft', ms: 2200, x: 14 },
      walkLeft: { next: 'sit', ms: 2300, x: 14 },
    };
    const cfg = nextMap[phase] || nextMap.sit;
    const t = setTimeout(() => {
      setPosX(cfg.x);
      setPhase(cfg.next);
    }, cfg.ms);
    timersRef.current.push(t);

    return () => clearTimeout(t);
  }, [phase, reducedMotion]);

  useEffect(() => () => clearAllTimers(), []);

  const handleBuddyClick = (e) => {
    e.stopPropagation();
    e.preventDefault();
    if (reducedMotion) return;
    if (phase === 'fall' || phase === 'grab' || phase === 'climb') return;

    clearAllTimers();
    setPhase('fall');

    const t1 = setTimeout(() => setPhase('grab'), 520);
    const t2 = setTimeout(() => setPhase('climb'), 1350);
    const t3 = setTimeout(() => setPhase('wave'), 2200);
    timersRef.current.push(t1, t2, t3);
  };

  const isSitting = phase === 'sit';
  const isWalking = phase === 'walkRight' || phase === 'walkLeft';
  const isFalling = phase === 'fall';
  const isGrabbing = phase === 'grab';
  const isClimbing = phase === 'climb';
  const isStunt = isFalling || isGrabbing || isClimbing;
  const facingLeft = phase === 'walkLeft';

  const getBodyY = () => {
    if (isFalling) return '38px';
    if (isGrabbing) return '32px';
    if (isClimbing) return '10px';
    if (isSitting) return '7px';
    return '0px';
  };

  const getBubbleText = () => {
    if (isFalling) return 'Whoa!!';
    if (isGrabbing) return 'Hold on!';
    if (isClimbing) return 'Got it!';
    if (phase === 'wave') return 'Join now!';
    return 'Join us!';
  };

  return (
    <div
      className="tf-buddy-track pointer-events-none select-none absolute left-0 right-0 -top-[52px] h-[56px] z-20"
      aria-hidden="true"
    >
      <style>{`
        .tf-buddy-actor {
          position: absolute;
          bottom: 0;
          left: 0;
          transition: transform 2.3s linear;
          will-change: transform;
          pointer-events: auto;
          cursor: pointer;
        }
        .tf-buddy-stunt-wrap {
          transition: transform 0.48s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }
        @keyframes tf-buddy-wave {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(-26deg); }
        }
        @keyframes tf-buddy-leg-a {
          0%, 100% { transform: rotate(-22deg); }
          50% { transform: rotate(22deg); }
        }
        @keyframes tf-buddy-leg-b {
          0%, 100% { transform: rotate(22deg); }
          50% { transform: rotate(-22deg); }
        }
        @keyframes tf-buddy-arm-swing {
          0%, 100% { transform: rotate(20deg); }
          50% { transform: rotate(-20deg); }
        }
        @keyframes tf-buddy-bob {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-1.8px); }
        }
        @keyframes tf-buddy-kick {
          0%, 100% { transform: rotate(-10deg); }
          50% { transform: rotate(12deg); }
        }
        @keyframes tf-bubble-pop {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-2px); }
        }
        @media (prefers-reduced-motion: no-preference) {
          .tf-buddy-arm-wave {
            transform-origin: 31px 23px;
            animation: tf-buddy-wave 0.65s ease-in-out infinite;
          }
          .tf-buddy-walking .tf-leg-l {
            transform-origin: 22px 35px;
            animation: tf-buddy-leg-a 0.38s ease-in-out infinite;
          }
          .tf-buddy-walking .tf-leg-r {
            transform-origin: 29px 35px;
            animation: tf-buddy-leg-b 0.38s ease-in-out infinite;
          }
          .tf-buddy-walking .tf-arm-l {
            transform-origin: 20px 23px;
            animation: tf-buddy-arm-swing 0.38s ease-in-out infinite;
          }
          .tf-buddy-walking .tf-buddy-body {
            animation: tf-buddy-bob 0.38s ease-in-out infinite;
          }
          .tf-buddy-grabbing .tf-leg-l,
          .tf-buddy-grabbing .tf-leg-r {
            transform-origin: 25px 35px;
            animation: tf-buddy-kick 0.32s ease-in-out infinite;
          }
          .tf-buddy-bubble {
            animation: tf-bubble-pop 2.2s ease-in-out infinite;
          }
        }
      `}</style>

      <div
        role="button"
        tabIndex={-1}
        onClick={handleBuddyClick}
        title="Click me!"
        className={`tf-buddy-actor ${isWalking ? 'tf-buddy-walking' : ''} ${
          isGrabbing ? 'tf-buddy-grabbing' : ''
        }`}
        style={{
          transform: `translateX(${posX}px)`,
        }}
      >
        <div
          className="tf-buddy-stunt-wrap"
          style={{
            transform: `translateY(${getBodyY()})`,
          }}
        >
          {/* Speech Bubble */}
          <div
            className="tf-buddy-bubble absolute -top-5 left-8 whitespace-nowrap rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold shadow-lg border border-[#3B2D46]/15"
            style={{ color: isFalling || isGrabbing ? '#B91A19' : '#3B2D46' }}
          >
            {getBubbleText()}
            <span className="absolute -bottom-1 left-2.5 w-2 h-2 bg-white rotate-45 border-r border-b border-[#3B2D46]/15" />
          </div>

          {/* Realistic Detailed Character SVG */}
          <svg
            width="48"
            height="56"
            viewBox="0 0 52 60"
            fill="none"
            style={{
              transform: `${facingLeft ? 'scaleX(-1)' : 'scaleX(1)'} ${
                isFalling ? 'rotate(-14deg)' : 'rotate(0deg)'
              }`,
              transition: 'transform 0.25s ease',
            }}
          >
            <defs>
              <linearGradient id="tf-polo" x1="17" y1="20" x2="35" y2="38" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#655276" />
                <stop offset="55%" stopColor="#4A3A59" />
                <stop offset="100%" stopColor="#32263D" />
              </linearGradient>
              <linearGradient id="tf-face" x1="19" y1="6" x2="33" y2="20" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FAD5B4" />
                <stop offset="70%" stopColor="#EEB98D" />
                <stop offset="100%" stopColor="#D99B6C" />
              </linearGradient>
              <linearGradient id="tf-pants" x1="20" y1="35" x2="32" y2="53" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#2F2A38" />
                <stop offset="100%" stopColor="#1B1821" />
              </linearGradient>
            </defs>

            {/* Contact shadow on button surface */}
            {!isFalling && !isGrabbing && (
              <ellipse
                cx="26"
                cy={isSitting ? 49 : 55.5}
                rx={isSitting ? 11.5 : 9}
                ry="2.4"
                fill="#1A161D"
                opacity={isClimbing ? 0.15 : 0.3}
              />
            )}

            <g className="tf-buddy-body">
              {/* Legs & Sneakers */}
              {isSitting ? (
                <g>
                  <path
                    d="M22.5 36 L19 42.5 L18 49"
                    stroke="#221E29"
                    strokeWidth="4.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path d="M14.5 48.5 Q18 47.5 21 49.2 L21 51 L14.5 51 Z" fill="#1A161D" />
                  <rect x="14.2" y="50.5" width="7" height="1.3" rx="0.6" fill="#FFFFFF" />

                  <path
                    d="M29.5 36 L32.5 42.5 L31.5 49"
                    stroke="#2F2A38"
                    strokeWidth="4.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path d="M28 48.5 Q31.5 47.5 34.5 49.2 L34.5 51 L28 51 Z" fill="#1A161D" />
                  <rect x="27.8" y="50.5" width="7" height="1.3" rx="0.6" fill="#FFFFFF" />
                </g>
              ) : isClimbing ? (
                <g>
                  {/* One knee hooking up onto the button rim */}
                  <path
                    d="M22.5 36 L18 43 L20 51"
                    stroke="#221E29"
                    strokeWidth="4.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M29.5 36 L35 39 L33 47"
                    stroke="#2F2A38"
                    strokeWidth="4.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <rect x="17" y="50.5" width="6.8" height="2.6" rx="1.2" fill="#1A161D" />
                  <rect x="30" y="46.5" width="6.8" height="2.6" rx="1.2" fill="#1A161D" />
                </g>
              ) : (
                <g>
                  <g className="tf-leg-l">
                    <path
                      d="M22.5 36 L21.5 52.5"
                      stroke="url(#tf-pants)"
                      strokeWidth="4.8"
                      strokeLinecap="round"
                    />
                    <path d="M18.2 52 Q22 50.8 25.5 52.6 L25.5 54.8 L18.2 54.8 Z" fill="#1A161D" />
                    <rect x="18" y="54.2" width="7.8" height="1.4" rx="0.7" fill="#FFFFFF" />
                  </g>

                  <g className="tf-leg-r">
                    <path
                      d="M29.5 36 L30.5 52.5"
                      stroke="url(#tf-pants)"
                      strokeWidth="4.8"
                      strokeLinecap="round"
                    />
                    <path d="M27.2 52 Q31 50.8 34.5 52.6 L34.5 54.8 L27.2 54.8 Z" fill="#1A161D" />
                    <rect x="27" y="54.2" width="7.8" height="1.4" rx="0.7" fill="#FFFFFF" />
                  </g>
                </g>
              )}

              {/* Back / Left Arm */}
              {isGrabbing || isClimbing || isFalling ? (
                <g>
                  {/* Reaching up to grab the button rim */}
                  <path
                    d="M19 23 L16 14 L18 6"
                    stroke="#433452"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="18.2" cy="5.5" r="2.2" fill="#F4C69C" stroke="#1A161D" strokeWidth="0.6" />
                </g>
              ) : (
                <g className={isWalking ? 'tf-arm-l' : ''}>
                  <path d="M19 23 L15 31" stroke="#3B2D46" strokeWidth="3.8" strokeLinecap="round" />
                  <path d="M15 31 L14 35" stroke="#E5B084" strokeWidth="3" strokeLinecap="round" />
                  <circle cx="13.8" cy="35.3" r="1.5" fill="#E5B084" />
                </g>
              )}

              {/* Torso: Realistic Polo Shirt */}
              <path
                d="M18.5 22 C18.5 20.2 20 19.5 22 19.5 L30 19.5 C32 19.5 33.5 20.2 33.5 22 L32.8 35.5 C32.7 36.8 31.5 37.5 30 37.5 L22 37.5 C20.5 37.5 19.3 36.8 19.2 35.5 Z"
                fill="url(#tf-polo)"
                stroke="#1A161D"
                strokeWidth="0.7"
              />
              {/* Collar & Placket */}
              <path d="M22.5 19.5 L26 23 L29.5 19.5" fill="none" stroke="#CEA72C" strokeWidth="1.3" strokeLinejoin="round" />
              <line x1="26" y1="23" x2="26" y2="26.5" stroke="#CEA72C" strokeWidth="0.9" strokeLinecap="round" />
              {/* Lanyard & ID Card */}
              <path d="M23.5 20 L26 29 L28.5 20" fill="none" stroke="#EDE0FF" strokeWidth="0.85" opacity="0.85" />
              <rect x="24.3" y="28.5" width="3.4" height="4.2" rx="0.7" fill="#FFFFFF" stroke="#3B2D46" strokeWidth="0.4" />
              <rect x="25" y="29.3" width="2" height="1.2" rx="0.3" fill="#CEA72C" />

              {/* Front / Right Arm */}
              {isGrabbing || isClimbing || isFalling ? (
                <g>
                  {/* Reaching up to grab the button rim */}
                  <path
                    d="M33 23 L36 14 L34 6"
                    stroke="#534360"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="33.8" cy="5.5" r="2.2" fill="#F4C69C" stroke="#1A161D" strokeWidth="0.6" />
                </g>
              ) : (
                <g className={!isWalking ? 'tf-buddy-arm-wave' : ''}>
                  <path
                    d={isWalking ? 'M33 23 L36.5 31' : 'M33 23 L38.5 18.5'}
                    stroke="#534360"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                  />
                  <path
                    d={isWalking ? 'M36.5 31 L37.5 35' : 'M38.5 18.5 L42 13.5'}
                    stroke="#F4C69C"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <circle cx={isWalking ? 37.7 : 42.3} cy={isWalking ? 35.3 : 13} r="1.7" fill="#F4C69C" />
                </g>
              )}

              {/* Neck */}
              <rect x="24" y="16.8" width="4" height="3.5" rx="1.4" fill="#E3AC7F" />

              {/* Ears */}
              <ellipse cx="19.3" cy="12.2" rx="1.4" ry="1.9" fill="#E3AC7F" />
              <ellipse cx="32.7" cy="12.2" rx="1.4" ry="1.9" fill="#E3AC7F" />

              {/* Head */}
              <path
                d="M19.5 11.5 C19.5 6.8 22.3 5 26 5 C29.7 5 32.5 6.8 32.5 11.5 C32.5 15.8 29.6 18.4 26 18.4 C22.4 18.4 19.5 15.8 19.5 11.5 Z"
                fill="url(#tf-face)"
                stroke="#1A161D"
                strokeWidth="0.65"
              />

              {/* Styled Hair with side volume */}
              <path
                d="M19.3 11.2 C19.2 5.4 23 4.2 26.8 4.4 C30.6 4.6 32.8 7.2 32.7 11.2 C31.4 9 29.2 8.2 25.5 8.5 C22.5 8.7 20.6 9.6 19.3 11.2 Z"
                fill="#221A29"
              />
              <path d="M22.5 5.8 Q26 5.2 29.5 6.5" stroke="#3D3149" strokeWidth="1" strokeLinecap="round" fill="none" />

              {/* Eyebrows */}
              <path
                d={isStunt ? 'M22 9.2 Q23.2 8.2 24.4 9.1' : 'M22.2 10 Q23.4 9.4 24.5 10'}
                stroke="#221A29"
                strokeWidth="0.85"
                strokeLinecap="round"
              />
              <path
                d={isStunt ? 'M27.6 9.1 Q28.8 8.2 30 9.2' : 'M27.5 10 Q28.6 9.4 29.8 10'}
                stroke="#221A29"
                strokeWidth="0.85"
                strokeLinecap="round"
              />

              {/* Eyes (wider when falling/grabbing) */}
              <circle cx="23.5" cy="11.8" r={isStunt ? 1.35 : 1.05} fill="#FFFFFF" />
              <circle cx="23.7" cy="11.8" r={isStunt ? 0.75 : 0.65} fill="#1A161D" />
              <circle cx="28.5" cy="11.8" r={isStunt ? 1.35 : 1.05} fill="#FFFFFF" />
              <circle cx="28.7" cy="11.8" r={isStunt ? 0.75 : 0.65} fill="#1A161D" />

              {/* Nose */}
              <path d="M26 12.2 L26.5 13.7 L25.6 13.9" stroke="#C5895D" strokeWidth="0.75" strokeLinecap="round" fill="none" />

              {/* Mouth (surprised 'O' when falling, friendly smile otherwise) */}
              {isFalling || isGrabbing ? (
                <ellipse cx="26" cy="15.8" rx="1.3" ry="1.5" fill="#7D3E32" />
              ) : (
                <path d="M23.8 15.2 Q26 16.9 28.4 15.1" stroke="#8C4F3E" strokeWidth="1.05" strokeLinecap="round" fill="none" />
              )}
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
