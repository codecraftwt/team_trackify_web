import { useRef, useState, useEffect, useMemo, Fragment } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import {
  FaRoute,
  FaMapMarkedAlt,
  FaMapMarkerAlt,
  FaCamera,
  FaCheckCircle,
  FaTimesCircle,
  FaChartLine,
  FaUsers,
  FaUser,
  FaBuilding,
  FaShieldAlt,
  FaHandshake,
  FaHeadset,
  FaApple,
  FaGooglePlay,
  FaBullseye,
  FaCreditCard,
  FaWrench,
  FaBullhorn,
  FaClipboardList,
  FaTruck,
  FaPlayCircle,
  FaMobileAlt,
  FaRegClock,
  FaCalendarAlt,
} from 'react-icons/fa';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import downapk from '../assets/downapk.png';
import fieldOpsHero from '../assets/field-ops-hero.jpg';
import ScrollToTopButton from '../components/common/ScrollToTopButton';
import { useTheme, alpha, ThemeProvider, createTheme } from '@mui/material';

const TypingText = ({ text }) => {
  const [displayText, setDisplayText] = useState('');
  const [phase, setPhase] = useState('typing');

  useEffect(() => {
    let timer;
    if (phase === 'typing') {
      if (displayText.length < text.length) {
        timer = setTimeout(() => {
          setDisplayText(text.substring(0, displayText.length + 1));
        }, 60);
      } else {
        timer = setTimeout(() => setPhase('paused'), 0);
      }
    } else if (phase === 'paused') {
      timer = setTimeout(() => setPhase('deleting'), 5000);
    } else if (phase === 'deleting') {
      if (displayText.length > 0) {
        timer = setTimeout(() => {
          setDisplayText(text.substring(0, displayText.length - 1));
        }, 25);
      } else {
        timer = setTimeout(() => setPhase('typing'), 500);
      }
    }
    return () => clearTimeout(timer);
  }, [displayText, phase, text]);

  return (
    <span>
      {displayText}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ repeat: Infinity, duration: 0.8, ease: 'easeInOut' }}
        style={{ display: 'inline-block', marginLeft: '2px', fontWeight: 'bold' }}
      />
    </span>
  );
};

const Kicker = ({ children, color, center }) => (
  <div className={`flex items-center gap-2 mb-3 ${center ? 'justify-center' : ''}`}>
    <span className="w-6 h-0.5 rounded-full" style={{ backgroundColor: color }} />
    <span className="text-xs font-bold uppercase tracking-widest" style={{ color }}>
      {children}
    </span>
    <span className="w-6 h-0.5 rounded-full" style={{ backgroundColor: color }} />
  </div>
);

const Counter = ({ value, suffix = '', decimals = 0, duration = 1.6 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let raf;
    let start;
    const tick = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Number((eased * value).toFixed(decimals)));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isInView, value, duration, decimals]);

  return <span ref={ref}>{display}{suffix}</span>;
};

const dotGrid = (color, size = 22) => ({
  backgroundImage: `radial-gradient(circle, ${color} 1px, transparent 1px)`,
  backgroundSize: `${size}px ${size}px`,
});

const Home = () => {
  const baseTheme = useTheme();
  const theme = useMemo(
    () =>
      createTheme(baseTheme, {
        palette: {
          primary: {
            main: '#2f6eaa',
            light: '#3088c7',
            dark: '#1e4f7a',
            contrastText: '#ffffff',
          },
        },
      }),
    [baseTheme]
  );
  const navigate = useNavigate();
  const [isVideoEnded, setIsVideoEnded] = useState(false);
  const [activeTeamTab, setActiveTeamTab] = useState(0);

  const handleAppStoreClick = () => {
    window.open('https://apps.apple.com/in/app/team-trackify/id6744400871', '_blank');
  };

  const handlePlayStoreClick = () => {
    window.open('https://play.google.com/store/apps/details?id=com.whc_tracking', '_blank');
  };

  const heroWords = [
    { text: 'Track', accent: false },
    { text: 'Every', accent: false },
    { text: 'Move.', accent: false },
    { text: 'Prove', accent: true },
    { text: 'Every', accent: true },
    { text: 'Visit.', accent: true },
  ];

  const stats = [
    { value: 10, suffix: 'K+', label: 'Active Users', icon: <FaUsers size={18} /> },
    { value: 500, suffix: '+', label: 'Companies', icon: <FaBuilding size={18} /> },
    { value: 99.9, suffix: '%', label: 'Uptime', decimals: 1, icon: <FaShieldAlt size={18} /> },
    { value: 24, suffix: '/7', label: 'Support', icon: <FaHeadset size={18} /> },
  ];

  const perfectFor = [
    {
      label: 'Field Sales Teams',
      shortLabel: 'Field Sales',
      title: 'Field Sales Teams',
      subtitle: 'Grow revenue with real-time beat tracking and instant outlet check-ins. Reps log meeting outcomes on the spot while managers see territory coverage live.',
      stat1Label: 'AVG. VISITS / DAY',
      stat1Value: '+34%',
      stat1Color: '#534360',
      stat2Label: 'REPORTING TIME',
      stat2Value: '0 min',
      stat2Color: '#8C7014',
      icon: <FaUsers size={15} />,
    },
    {
      label: 'Collection Agents',
      shortLabel: 'Collections',
      title: 'Collection Agents',
      subtitle: 'Eliminate disputed client visits by verifying every collection attempt with timestamped GPS coordinates and live camera proof.',
      stat1Label: 'VISIT AUTHENTICITY',
      stat1Value: '100%',
      stat1Color: '#8C7014',
      stat2Label: 'DISPUTE RATE',
      stat2Value: '-68%',
      stat2Color: '#534360',
      icon: <FaUser size={15} />,
    },
    {
      label: 'Service Engineers',
      shortLabel: 'Service',
      title: 'Service Engineers',
      subtitle: 'Dispatch the nearest technician, track on-site arrival and completion times, and attach before-and-after repair photos directly to each ticket.',
      stat1Label: 'SLA COMPLIANCE',
      stat1Value: '98.4%',
      stat1Color: '#8C7014',
      stat2Label: 'DISPATCH SPEED',
      stat2Value: '2.4x',
      stat2Color: '#534360',
      icon: <FaWrench size={15} />,
    },
    {
      label: 'Marketing Executives',
      shortLabel: 'Marketing',
      title: 'Marketing Executives',
      subtitle: 'Expand regional reach with precise territory mapping, retail activation photo logs, and campaign coverage analytics.',
      stat1Label: 'TERRITORY COVERAGE',
      stat1Value: '+42%',
      stat1Color: '#534360',
      stat2Label: 'AUDIT PROOF',
      stat2Value: 'Instant',
      stat2Color: '#8C7014',
      icon: <FaBullhorn size={15} />,
    },
    {
      label: 'Survey & Inspection',
      shortLabel: 'Survey',
      title: 'Survey & Inspection Teams',
      subtitle: 'Ensure regulatory compliance using authentic, location-tagged inspection logs with immutable timestamps and site photos.',
      stat1Label: 'GEO-TAG ACCURACY',
      stat1Value: '< 5m',
      stat1Color: '#8C7014',
      stat2Label: 'PAPERWORK',
      stat2Value: 'Zero',
      stat2Color: '#534360',
      icon: <FaClipboardList size={15} />,
    },
    {
      label: 'Delivery & Logistics',
      shortLabel: 'Delivery',
      title: 'Delivery & Logistics',
      subtitle: 'Track and manage field fleets for smoother, faster deliveries with live route visibility and instant proof-of-delivery capture.',
      stat1Label: 'ON-TIME DROPS',
      stat1Value: '96.2%',
      stat1Color: '#8C7014',
      stat2Label: 'IDLE TIME',
      stat2Value: '-29%',
      stat2Color: '#534360',
      icon: <FaTruck size={15} />,
    },
  ];

  const oldWayPoints = [
    'Manual paper reports and hours wasted reconciling logs',
    'No real proof that a scheduled field visit actually occurred',
    'Constant follow-up calls asking "Where are you right now?"',
    'Travel bills, leads, and completed tasks left in doubt',
  ];

  const newWayPoints = [
    'Live employee location tracking across every active route',
    'Real-time visit proof with live photo and GPS coordinates',
    'Accurate geo-verified attendance and mileage reports',
    'Complete visibility and operational control from one dashboard',
  ];

  const steps = [
    {
      stepLabel: 'STEP 01',
      title: 'Sign Up & Invite Team',
      shortDescription: 'Onboard everyone in minutes with zero complex setup.',
      description: 'Create your workspace and invite field members via SMS or email. Onboard everyone in minutes without complex setup.',
      icon: <FaUsers size={18} />,
    },
    {
      stepLabel: 'STEP 02',
      title: 'Track & Verify Visits',
      shortDescription: 'Reps check in with GPS and live photo proof.',
      description: 'Employees check in with GPS and live photo proof on mobile, authenticating every client visit in real time.',
      icon: <FaCamera size={18} />,
    },
    {
      stepLabel: 'STEP 03',
      title: 'Get Real-Time Insights',
      shortDescription: 'Monitor movement and attendance in your admin dashboard.',
      description: 'Monitor live movement, export attendance logs, and analyze territory performance from your admin dashboard.',
      icon: <FaChartLine size={18} />,
    },
  ];



  const whyChoose = [
    {
      icon: <FaBullseye size={18} />,
      title: 'Real-Time Accuracy',
      subtitle: 'Know exactly where your team is, always. Leverage precision GPS tracking and live status updates for complete operational visibility.',
      iconColor: '#EDD3FA',
      iconBg: 'rgba(237, 211, 250, 0.14)'
    },
    {
      icon: <FaShieldAlt size={18} />,
      title: 'Secure & Reliable Data',
      subtitle: 'Your business information stays safe. We utilize enterprise-grade encryption and automated cloud backups to protect your sensitive data.',
      iconColor: '#CEA72C',
      iconBg: 'rgba(206, 167, 44, 0.18)',
      highlight: true
    },
    {
      icon: <FaChartLine size={18} />,
      title: 'Scalable for Growing\nTeams',
      subtitle: 'From 10 to 10,000+ users, we grow with you. Our robust cloud infrastructure seamlessly adapts without compromising on performance.',
      iconColor: '#EDD3FA',
      iconBg: 'rgba(237, 211, 250, 0.14)'
    },
  ];

  return (
    <ThemeProvider theme={theme}>
      <div className="min-h-screen flex flex-col overflow-x-hidden" style={{ backgroundColor: theme.palette.background.paper }}>
        <style>{`
        @keyframes tf-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .tf-marquee-track { display: flex; width: max-content; animation: tf-marquee 28s linear infinite; }
        .tf-marquee-track.reverse { animation-direction: reverse; }
        .tf-marquee-wrap:hover .tf-marquee-track { animation-play-state: paused; }
        @keyframes tf-blob { 0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(20px, -25px) scale(1.08); } }
        .tf-blob { animation: tf-blob 10s ease-in-out infinite; }
      `}</style>

        <Header />

        {/* Hero — animated gradient mesh, word-cascade headline, 3D-tilted device */}
        <section
          className="relative overflow-hidden sm:min-h-screen sm:flex sm:items-center pt-16 pb-6 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-16"
          style={{ backgroundColor: '#534360' }}
        >
          <div className="container-custom relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-4 sm:gap-8 lg:gap-12 items-center">
              <div className="text-left">
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 mb-3 sm:mb-5"
                  style={{
                    backgroundColor: 'rgba(206, 167, 44, 0.08)',
                    border: '1px solid rgba(206, 167, 44, 0.4)',
                  }}
                >
                  <FaCheckCircle size={13} style={{ color: '#CEA72C' }} />
                  <span className="text-[11px] sm:text-sm font-semibold whitespace-nowrap" style={{ color: '#CEA72C' }}>
                    Trusted by 500+ Businesses<span className="hidden sm:inline"> Worldwide</span>
                  </span>
                </motion.div>

                <motion.h1
                  initial="hidden"
                  animate="visible"
                  variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
                  className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight mb-3 sm:mb-4"
                  style={{ color: '#FFFFFF' }}
                >
                  {heroWords.map((w, i) => (
                    <motion.span
                      key={i}
                      variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
                      className="inline-block mr-2 sm:mr-3"
                    >
                      {w.text}
                    </motion.span>
                  ))}
                </motion.h1>

                <p className="text-sm sm:text-base mb-4 sm:mb-8 leading-relaxed max-w-lg" style={{ color: '#EDD3FA' }}>
                  Real-time workforce tracking, geo-verified photo visit proof, and complete operational control from one admin dashboard.
                </p>

                <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-4 justify-start items-stretch sm:items-center mb-0 sm:mb-8">
                  <motion.button
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => navigate('/contact')}
                    className="w-full sm:w-auto justify-center font-semibold text-[13px] sm:text-base px-6 py-2.5 sm:px-7 sm:py-3 rounded-full transition-all duration-300 flex items-center gap-2 cursor-pointer"
                    style={{
                      backgroundColor: '#CEA72C',
                      color: '#1A161D',
                      boxShadow: '0 10px 25px -8px rgba(206, 167, 44, 0.45)',
                    }}
                  >
                    <FaCalendarAlt size={14} />
                    Book a Live Demo
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => navigate('/pricing')}
                    className="w-full sm:w-auto justify-center font-semibold text-[13px] sm:text-base px-6 py-2.5 sm:px-7 sm:py-3 rounded-full flex items-center gap-2 transition-all duration-300 cursor-pointer"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.08)',
                      color: '#FFFFFF',
                      border: '1px solid rgba(255, 255, 255, 0.25)',
                    }}
                  >
                    Get Started
                  </motion.button>
                </div>

                <div
                  className="hidden sm:flex flex-wrap items-center gap-x-6 gap-y-3 pt-4 text-xs sm:text-sm font-medium"
                  style={{ color: '#EDD3FA' }}
                >
                  <span className="inline-flex items-center gap-2">
                    <FaBullseye size={14} style={{ color: '#CEA72C' }} />
                    Live GPS Telemetry
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <FaCamera size={14} style={{ color: '#CEA72C' }} />
                    Photo Visit Proof
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <FaClipboardList size={14} style={{ color: '#CEA72C' }} />
                    Automated Attendance
                  </span>
                </div>

              </div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-lg mx-auto bg-white rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl"
              >
                {/* Card Header */}
                <div className="flex items-center justify-between gap-2 sm:gap-3 mb-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="hidden sm:flex w-9 h-9 rounded-full items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: '#EDE6EA', color: '#534360' }}
                    >
                      <FaBullseye size={15} />
                    </div>
                    <div className="text-left min-w-0">
                      <div className="text-[13px] sm:text-base font-bold leading-tight whitespace-nowrap" style={{ color: '#1A161D' }}>
                        Live Field Operations
                      </div>
                      <div className="text-[10px] sm:text-xs font-medium whitespace-nowrap" style={{ color: '#554E5A' }}>
                        14 reps active • <span className="hidden sm:inline">Updated </span>12s ago
                      </div>
                    </div>
                  </div>
                  <span
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-semibold flex-shrink-0 whitespace-nowrap"
                    style={{ backgroundColor: '#CEA72C', color: '#1A161D' }}
                  >
                    <FaCheckCircle size={10} />
                    GPS Verified
                  </span>
                </div>

                {/* Main Photo Container */}
                <div className="relative rounded-xl sm:rounded-2xl overflow-hidden mb-0 sm:mb-3.5">
                  <img
                    src={fieldOpsHero}
                    alt="Live Field Operations — Rohan Mehta"
                    className="w-full h-44 sm:h-64 object-cover object-top block"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 px-3 py-2.5 sm:px-4 sm:py-3 flex items-end justify-between gap-2"
                    style={{ background: 'linear-gradient(180deg, rgba(26, 22, 29, 0) 0%, rgba(26, 22, 29, 0.88) 100%)' }}
                  >
                    <div className="text-left min-w-0">
                      <div className="text-xs sm:text-sm font-bold text-white leading-snug whitespace-nowrap truncate">
                        Rohan Mehta <span className="sm:hidden">• Apex Retail</span><span className="hidden sm:inline">— Apex Retail Hub</span>
                      </div>
                      <div className="text-[10px] sm:text-[11px] text-white/85 font-medium whitespace-nowrap">
                        12.9716° N, 77.5946° E<span className="hidden sm:inline"> • 10:42 AM</span>
                      </div>
                    </div>
                    <span
                      className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-semibold flex-shrink-0 whitespace-nowrap"
                      style={{ backgroundColor: '#CEA72C', color: '#1A161D' }}
                    >
                      <span className="sm:hidden">10:42 AM</span>
                      <span className="hidden sm:inline">Photo Logged</span>
                    </span>
                  </div>
                </div>

                {/* Bottom 2-Column Activity Row */}
                <div className="hidden sm:grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div
                    className="rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2"
                    style={{ backgroundColor: '#FAF7F9' }}
                  >
                    <div className="text-left">
                      <div className="text-xs font-bold leading-snug" style={{ color: '#1A161D' }}>
                        Metro Electricals
                      </div>
                      <div className="text-[11px]" style={{ color: '#554E5A' }}>
                        Ananya S. • 10:18 AM
                      </div>
                    </div>
                    <FaShieldAlt size={14} className="flex-shrink-0" style={{ color: '#534360' }} />
                  </div>

                  <div
                    className="rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2"
                    style={{ backgroundColor: '#FAF7F9' }}
                  >
                    <div className="text-left">
                      <div className="text-xs font-bold leading-snug" style={{ color: '#1A161D' }}>
                        Kiran Logistics Park
                      </div>
                      <div className="text-[11px]" style={{ color: '#554E5A' }}>
                        Vikram P. • 09:54 AM
                      </div>
                    </div>
                    <FaShieldAlt size={14} className="flex-shrink-0" style={{ color: '#534360' }} />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Interactive Tabbed Section — who it's for */}
        <section className="py-6 sm:py-10 md:py-12" style={{ backgroundColor: '#EDE6EA' }}>
          <div className="container-custom max-w-7xl">
            <div className="text-left mb-4 sm:mb-6">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight mb-1.5 sm:mb-2" style={{ color: '#1A161D' }}>
                Built for Every Kind of Field Team
              </h2>
              <p className="text-xs sm:text-sm md:text-base max-w-xl leading-relaxed" style={{ color: '#554E5A' }}>
                <span className="sm:hidden">Tap a role to see how Team Trackify verifies visits.</span>
                <span className="hidden sm:inline">Select your team type to see how Team Trackify verifies visits and streamlines daily field reporting.</span>
              </p>
            </div>

            {/* Tab Pills */}
            <div className="flex flex-wrap lg:flex-nowrap items-center gap-1 sm:gap-2.5 mb-4 sm:mb-6">
              {perfectFor.map((item, index) => {
                const isSelected = activeTeamTab === index;
                return (
                  <button
                    key={item.label}
                    onClick={() => setActiveTeamTab(index)}
                    className="inline-flex items-center gap-1 sm:gap-2 px-2 py-1 sm:px-3.5 sm:py-2 rounded-full text-[10px] sm:text-[13px] font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer shadow-sm"
                    style={{
                      backgroundColor: isSelected ? '#534360' : '#FFFFFF',
                      color: isSelected ? '#FFFFFF' : '#1A161D',
                      border: isSelected ? '1px solid #534360' : '1px solid rgba(83, 67, 96, 0.12)',
                    }}
                  >
                    <span className="hidden sm:inline-flex">{item.icon}</span>
                    <span className="sm:hidden">{item.shortLabel}</span>
                    <span className="hidden sm:inline">{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Tab Detail Card */}
            {(() => {
              const activeTeam = perfectFor[activeTeamTab];
              return (
                <div
                  className="bg-white rounded-2xl p-4 sm:p-5 md:p-7 grid grid-cols-1 lg:grid-cols-[1.35fr_0.85fr] gap-3 sm:gap-6 items-center"
                  style={{
                    borderTop: '3px solid #534360',
                    boxShadow: '0 10px 30px -12px rgba(83, 67, 96, 0.16)',
                  }}
                >
                  <div className="text-left">
                    <h3 className="text-base sm:text-lg md:text-xl font-bold mb-1 sm:mb-2" style={{ color: '#1A161D' }}>
                      {activeTeam.title}
                    </h3>
                    <p className="mb-0 text-xs sm:text-sm leading-snug sm:leading-relaxed max-w-xl line-clamp-2 sm:line-clamp-none" style={{ color: '#554E5A' }}>
                      {activeTeam.subtitle}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
                    <div className="rounded-xl px-3 py-2.5 sm:px-4 sm:py-3.5" style={{ backgroundColor: '#EDE6EA' }}>
                      <div className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider mb-0.5 sm:mb-1 whitespace-nowrap truncate" style={{ color: '#554E5A' }}>
                        {activeTeam.stat1Label}
                      </div>
                      <div className="text-lg sm:text-xl md:text-2xl font-bold leading-tight" style={{ color: activeTeam.stat1Color }}>
                        {activeTeam.stat1Value}
                      </div>
                    </div>
                    <div className="rounded-xl px-3 py-2.5 sm:px-4 sm:py-3.5" style={{ backgroundColor: '#EDE6EA' }}>
                      <div className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider mb-0.5 sm:mb-1 whitespace-nowrap truncate" style={{ color: '#554E5A' }}>
                        {activeTeam.stat2Label}
                      </div>
                      <div className="text-lg sm:text-xl md:text-2xl font-bold leading-tight" style={{ color: activeTeam.stat2Color }}>
                        {activeTeam.stat2Value}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </section>

        {/* Old way vs Trackify way */}
        <section className="py-6 sm:py-14 md:py-16" style={{ backgroundColor: '#323032' }}>
          <div className="container-custom max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-left mb-3 sm:mb-10"
            >
              <h2 className="text-xl sm:text-3xl md:text-4xl font-bold leading-tight mb-0 sm:mb-3" style={{ color: '#FFFFFF' }}>
                From Guesswork to Ground Truth
              </h2>
              <p className="hidden sm:block text-sm md:text-base max-w-xl leading-relaxed" style={{ color: '#EDD3FA' }}>
                Replace manual phone check-ins and paper timesheets with live, geo-verified operational data.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-6 items-stretch">
              {/* Left Card: Without Trackify */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-2xl p-3 sm:p-6 md:p-8"
                style={{
                  backgroundColor: '#282628',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                }}
              >
                <div className="flex items-center justify-between gap-2 mb-2 sm:mb-6">
                  <h3 className="text-sm sm:text-lg md:text-xl font-bold whitespace-nowrap" style={{ color: '#FFFFFF' }}>
                    Without Trackify
                  </h3>
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold whitespace-nowrap flex-shrink-0"
                    style={{ backgroundColor: '#FAD4D8', color: '#94043D' }}
                  >
                    <FaTimesCircle size={11} className="hidden sm:inline" />
                    <span className="sm:hidden">Unverified</span>
                    <span className="hidden sm:inline">Manual &amp; Unverified</span>
                  </span>
                </div>
                <ul className="space-y-1 sm:space-y-4 p-0 m-0 list-none text-left">
                  {oldWayPoints.map((point, index) => (
                    <li key={index} className="flex items-start gap-2 sm:gap-3">
                      <span className="mt-0.5 text-[11px] sm:text-sm font-bold flex-shrink-0" style={{ color: '#FCA5A5' }}>
                        ✕
                      </span>
                      <span className="text-[11px] sm:text-sm md:text-[15px] leading-tight sm:leading-relaxed" style={{ color: 'rgba(255, 255, 255, 0.88)' }}>
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Right Card: With Team Trackify */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="rounded-2xl p-3 sm:p-6 md:p-8"
                style={{
                  backgroundColor: '#544261',
                  border: '1px solid #CEA72C',
                }}
              >
                <div className="flex items-center justify-between gap-2 mb-2 sm:mb-6">
                  <h3 className="text-sm sm:text-lg md:text-xl font-bold whitespace-nowrap" style={{ color: '#FFFFFF' }}>
                    With Team Trackify
                  </h3>
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold whitespace-nowrap flex-shrink-0"
                    style={{ backgroundColor: '#CEA72C', color: '#1A161D' }}
                  >
                    <FaCheckCircle size={11} className="hidden sm:inline" />
                    <span className="sm:hidden">Verified</span>
                    <span className="hidden sm:inline">Verified Ground Truth</span>
                  </span>
                </div>
                <ul className="space-y-1 sm:space-y-4 p-0 m-0 list-none text-left">
                  {newWayPoints.map((point, index) => (
                    <li key={index} className="flex items-start gap-2 sm:gap-3">
                      <FaCheckCircle className="flex-shrink-0 mt-0.5 sm:mt-1" size={12} style={{ color: '#CEA72C' }} />
                      <span className="text-[11px] sm:text-sm md:text-[15px] leading-tight sm:leading-relaxed" style={{ color: '#FFFFFF' }}>
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-6 sm:py-14 md:py-16" style={{ backgroundColor: '#EDE6EA' }}>
          <div className="container-custom max-w-6xl">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-4 sm:mb-6">
              <div className="text-left">
                <h2 className="text-2xl md:text-3xl font-bold leading-tight mb-0 sm:mb-1.5" style={{ color: '#1A161D' }}>
                  <span className="sm:hidden">Up and Running<br />in Three Steps</span>
                  <span className="hidden sm:inline">Up and Running in Three Simple Steps</span>
                </h2>
                <p className="hidden sm:block text-sm max-w-lg leading-relaxed" style={{ color: '#554E5A' }}>
                  Deploy across your entire field organization in minutes—no hardware installation required.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-5 mb-0 sm:mb-6">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="bg-white rounded-2xl p-4 sm:p-5 md:p-6 text-left shadow-sm flex md:block items-start gap-3.5"
                  style={{ border: '1px solid rgba(83, 67, 96, 0.08)' }}
                >
                  {/* Mobile Left Icon */}
                  <div
                    className="md:hidden w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: '#534360', color: '#FFFFFF' }}
                  >
                    {step.icon}
                  </div>

                  {/* Desktop Top Row */}
                  <div className="hidden md:flex items-center justify-between mb-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: '#534360', color: '#FFFFFF' }}
                    >
                      {step.icon}
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: '#8C7014' }}>
                      {step.stepLabel}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <span className="md:hidden block text-[10px] font-semibold uppercase tracking-wider mb-0.5" style={{ color: '#8C7014' }}>
                      {step.stepLabel}
                    </span>
                    <h3 className="text-sm sm:text-base md:text-lg font-bold mb-1 sm:mb-1.5 leading-snug" style={{ color: '#1A161D' }}>
                      {step.title}
                    </h3>
                    <p className="mb-0 text-xs sm:text-[13px] leading-snug sm:leading-relaxed" style={{ color: '#554E5A' }}>
                      <span className="sm:hidden">{step.shortDescription}</span>
                      <span className="hidden sm:inline">{step.description}</span>
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom 3-Column Feature Strip */}
            <div
              className="hidden sm:grid grid-cols-1 md:grid-cols-3 gap-5 pt-5"
              style={{ borderTop: '1px solid rgba(83, 67, 96, 0.14)' }}
            >
              <div className="flex items-start gap-3.5 text-left">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ backgroundColor: '#E3DCE1', color: '#534360' }}
                >
                  <FaBullseye size={15} />
                </div>
                <div>
                  <h4 className="text-sm font-bold mb-1" style={{ color: '#1A161D' }}>
                    Real-Time Accuracy
                  </h4>
                  <p className="text-xs sm:text-[13px] leading-relaxed" style={{ color: '#554E5A' }}>
                    Precision GPS tracking and live status updates for complete operational visibility.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 text-left">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ backgroundColor: '#E3DCE1', color: '#534360' }}
                >
                  <FaShieldAlt size={15} />
                </div>
                <div>
                  <h4 className="text-sm font-bold mb-1" style={{ color: '#1A161D' }}>
                    Secure &amp; Reliable Data
                  </h4>
                  <p className="text-xs sm:text-[13px] leading-relaxed" style={{ color: '#554E5A' }}>
                    Enterprise-grade encryption and automated cloud backups protect sensitive field data.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 text-left">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ backgroundColor: '#E3DCE1', color: '#534360' }}
                >
                  <FaChartLine size={15} />
                </div>
                <div>
                  <h4 className="text-sm font-bold mb-1" style={{ color: '#1A161D' }}>
                    Scalable for Growing Teams
                  </h4>
                  <p className="text-xs sm:text-[13px] leading-relaxed" style={{ color: '#554E5A' }}>
                    From 10 to 10,000+ users, cloud infrastructure adapts without slowing down.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cards Grid — Why Us */}
        <section
          className="py-6 sm:py-14 md:py-16 relative overflow-hidden"
          style={{ backgroundColor: '#151315' }}
        >
          <div className="container-custom max-w-6xl relative z-10">

            <div className="mb-3 sm:mb-12 max-w-2xl text-left">
              <div className="mb-1 sm:mb-3">
                <Kicker color="#CEA72C">Know More About Us</Kicker>
              </div>
              <h2 className="text-xl sm:text-3xl md:text-4xl lg:text-[2.6rem] font-bold" style={{ lineHeight: '1.2', color: '#FFFFFF' }}>
                We Believe In Good Ideas<br />
                <span style={{ color: '#EDD3FA' }}>Built on Flexibility &amp; Precision</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-6 items-center">
              {whyChoose.map((item, index) => (
                <div
                  key={index}
                  className={`flex flex-col text-left p-3 sm:p-6 md:p-8 transition-all duration-300 rounded-2xl sm:rounded-3xl ${item.highlight ? 'scale-100 md:scale-[1.03] z-10 shadow-2xl' : 'hover:-translate-y-1'}`}
                  style={{
                    backgroundColor: '#1D1B1D',
                    border: item.highlight
                      ? '1px solid rgba(206, 167, 44, 0.55)'
                      : '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <div className="flex items-center gap-2.5 sm:gap-3.5 mb-1.5 sm:mb-5">
                    <div
                      className="w-8 h-8 sm:w-12 sm:h-12 flex items-center justify-center rounded-full flex-shrink-0"
                      style={{ backgroundColor: item.iconBg, color: item.iconColor }}
                    >
                      {item.icon}
                    </div>
                    <h3 className="text-sm sm:text-base md:text-lg font-bold leading-snug" style={{ color: '#FFFFFF' }}>
                      {item.title.split('\n').map((line, i) => (
                        <Fragment key={i}>
                          {i > 0 && <span className="sm:hidden"> </span>}
                          {line}
                          {i !== item.title.split('\n').length - 1 && <br className="hidden sm:inline" />}
                        </Fragment>
                      ))}
                    </h3>
                  </div>
                  <p className="mb-0 text-[11px] sm:text-sm font-normal leading-tight sm:leading-relaxed" style={{ color: 'rgba(255, 255, 255, 0.72)' }}>
                    {item.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>



        {/* Available Now — App Download Banner */}
        <section className="py-6 sm:py-12 md:py-16" style={{ backgroundColor: '#EDE6EA' }}>
          <div className="container-custom max-w-6xl">
            <div
              className="rounded-3xl p-4 sm:p-6 md:p-10 shadow-xl grid grid-cols-1 lg:grid-cols-[1.2fr_0.85fr] gap-5 sm:gap-8 items-center"
              style={{
                background: 'linear-gradient(110deg, #282628 0%, #323032 55%, #534360 100%)',
              }}
            >
              {/* Left Content Side (bottom on mobile, left on desktop) */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-left order-2 lg:order-1"
              >
                <h2 className="text-xl sm:text-3xl md:text-4xl font-bold leading-tight mb-4" style={{ color: '#FFFFFF' }}>
                  <span className="sm:hidden">Ready to Get Started<br />with Team Trackify?</span>
                  <span className="hidden sm:inline">Download Our Mobile App<br />&amp; Start Tracking Today</span>
                </h2>
                <p className="hidden sm:block text-sm md:text-base mb-7 leading-relaxed max-w-lg" style={{ color: '#EDD3FA' }}>
                  Equip your field team with instant check-ins on iOS and Android, or book a guided walkthrough with our onboarding specialists.
                </p>
                <div className="grid grid-cols-2 sm:flex sm:flex-nowrap items-center gap-2.5">
                  <motion.button
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => navigate('/contact')}
                    className="col-span-2 sm:col-span-1 w-full sm:w-auto justify-center inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-[13px] font-semibold whitespace-nowrap transition-all cursor-pointer"
                    style={{ backgroundColor: '#CEA72C', color: '#1A161D' }}
                  >
                    <FaCalendarAlt size={13} className="hidden sm:inline" />
                    <span>Book a Live Demo</span>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleAppStoreClick}
                    className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-[13px] font-semibold whitespace-nowrap transition-all cursor-pointer"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.08)',
                      color: '#FFFFFF',
                      border: '1px solid rgba(255, 255, 255, 0.25)',
                    }}
                  >
                    <FaApple size={14} className="hidden sm:inline" />
                    <span>App Store</span>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handlePlayStoreClick}
                    className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-[13px] font-semibold whitespace-nowrap transition-all cursor-pointer"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.08)',
                      color: '#FFFFFF',
                      border: '1px solid rgba(255, 255, 255, 0.25)',
                    }}
                  >
                    <FaGooglePlay size={13} className="hidden sm:inline" />
                    <span>Google Play</span>
                  </motion.button>
                </div>
              </motion.div>

              {/* Right Image Side (top on mobile, right on desktop) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-2xl p-3 sm:p-4 flex items-center justify-center overflow-hidden order-1 lg:order-2"
                style={{ backgroundColor: '#F6F3F5' }}
              >
                <img
                  src={downapk}
                  alt="Trackify App on Mobile"
                  className="w-full max-h-44 sm:max-h-64 md:max-h-72 object-contain"
                />
              </motion.div>
            </div>
          </div>
        </section>


        {/* Closing CTA & Footer Wrapper */}
        <div>

          {/* Closing CTA */}
          <section
            className="py-8 sm:py-14 md:py-20 relative overflow-hidden"
            style={{ background: 'linear-gradient(125deg, #FDF8FC 0%, #F7F2FA 60%, #EDE2F8 100%)' }}
          >
            <div className="container-custom relative z-10">
              <div
                className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5 sm:gap-8 max-w-6xl mx-auto rounded-2xl p-6 sm:p-8 md:p-11 shadow-xl"
                style={{
                  background: 'linear-gradient(110deg, #4B3C57 0%, #534360 55%, #463751 100%)',
                }}
              >

                {/* Left: Text */}
                <div className="flex flex-col items-start text-left max-w-xl">
                  <span
                    className="sm:hidden inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-4"
                    style={{
                      backgroundColor: 'rgba(26, 22, 29, 0.45)',
                      border: '1px solid rgba(206, 167, 44, 0.45)',
                      color: '#CEA72C',
                    }}
                  >
                    <span>🚀</span>
                    <span>Live in Minutes</span>
                  </span>

                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-3 leading-tight" style={{ color: '#FFFFFF' }}>
                    Ready to Get Started with <br />
                    <span style={{ color: '#CEA72C' }}>
                      Team Trackify?
                    </span>
                  </h2>
                  <p className="mb-0 text-sm md:text-base leading-relaxed" style={{ color: '#EDD3FA' }}>
                    Join thousands of businesses who trust Team Trackify for smarter tracking and stronger results.
                  </p>
                </div>

                {/* Right: CTA Button */}
                <div className="w-full md:w-auto flex-shrink-0 flex flex-col items-stretch md:items-center">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => navigate('/pricing')}
                    className="w-full md:w-auto justify-center font-semibold px-7 py-3 rounded-full transition-all duration-300 text-sm inline-flex items-center gap-2 shadow-lg hover:shadow-xl cursor-pointer"
                    style={{ backgroundColor: '#CEA72C', color: '#1A161D' }}
                  >
                    <span>Get Started Today</span>
                    <FiArrowRight size={15} />
                  </motion.button>
                </div>

              </div>
            </div>
          </section>

          {/* Footer */}
          <Footer />

        </div>

        <ScrollToTopButton />
      </div>
    </ThemeProvider>
  );
};

export default Home;
