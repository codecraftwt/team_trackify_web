import { useRef, useState, useEffect, useMemo } from 'react';
import { motion, useInView } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useTheme, alpha, Box, Typography, Button, Container, Grid, ThemeProvider, createTheme } from '@mui/material';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ScrollToTopButton from '../components/common/ScrollToTopButton';
import { FaCheckCircle, FaGooglePlay, FaApple, FaRoute } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import GroupsIcon from '@mui/icons-material/Groups';
import TargetIcon from '@mui/icons-material/TrackChanges';
import LightbulbIcon from '@mui/icons-material/Lightbulb';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import VisibilityIcon from '@mui/icons-material/Visibility';
import SpeedIcon from '@mui/icons-material/Speed';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import BatteryChargingFullIcon from '@mui/icons-material/BatteryChargingFull';
import WifiOffIcon from '@mui/icons-material/WifiOff';
import PrivacyTipIcon from '@mui/icons-material/PrivacyTip';
import TouchAppIcon from '@mui/icons-material/TouchApp';
import aboutImage from '../assets/About_Section.jpg';
import fieldOpsHero from '../assets/field-ops-hero.jpg';
import yearlyImage from '../assets/yearly.png';
import whiteBg from '../assets/white-bg.png';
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

const About = () => {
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

  const empowermentList = [
    'Monitor live employee locations',
    'Review exact routes followed during the day',
    'Maintain accurate, tamper-resistant records',
    'Improve accountability without follow-ups',
  ];

  const values = [
    {
      icon: <GroupsIcon sx={{ fontSize: 28 }} />,
      title: 'Team First',
      description: 'We believe in empowering field teams with tools that make their jobs easier, not harder.',
      color: theme.palette.primary.main,
    },
    {
      icon: <TargetIcon sx={{ fontSize: 28 }} />,
      title: 'Absolute Transparency',
      description: 'Building trust through clear, undeniable data and real-time visibility for everyone involved.',
      color: '#8B5CF6',
    },
    {
      icon: <SpeedIcon sx={{ fontSize: 28 }} />,
      title: 'Speed & Efficiency',
      description: 'Optimizing routes and reducing administrative overhead so your team can focus on real work.',
      color: '#EAB308',
    },
    {
      icon: <TrendingUpIcon sx={{ fontSize: 28 }} />,
      title: 'Continuous Growth',
      description: 'Providing the insights and analytics needed to scale operations predictably and profitably.',
      color: '#22c55e',
    },
  ];

  const stats = [
    { value: 10, suffix: 'K+', label: 'Active Users', decimals: 0 },
    { value: 500, suffix: '+', label: 'Companies', decimals: 0 },
    { value: 99.9, suffix: '%', label: 'Uptime', decimals: 1 },
    { value: 24, suffix: '/7', label: 'Support', decimals: 0 },
  ];

  return (
    <ThemeProvider theme={theme}>
      <div className="min-h-screen flex flex-col overflow-x-hidden" style={{ backgroundColor: theme.palette.background.paper }}>
        <Header />

        {/* 1. Hero Section */}
        <section
          className="relative overflow-hidden pt-20 pb-10 sm:min-h-screen sm:flex sm:items-center sm:pt-24 sm:pb-16"
          style={{ backgroundColor: '#F6EFF3' }}
        >
          <div className="container-custom max-w-7xl relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-4 sm:gap-10 lg:gap-16 items-center">

              {/* Left Column: Text Content */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                className="text-left"
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="hidden sm:inline-block w-6 h-0.5 rounded-full" style={{ backgroundColor: '#534360' }} />
                  <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest" style={{ color: '#534360' }}>
                    About Team Trackify
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-[3.15rem] font-bold mb-3" style={{ color: '#1A161D', lineHeight: 1.2 }}>
                  Transform Your
                  <span className="block mt-1.5" style={{ color: '#534360' }}>
                    Field Operations
                  </span>
                </h1>

                <p className="text-sm sm:text-base max-w-lg leading-relaxed mb-4 sm:mb-8" style={{ color: '#554E5A' }}>
                  We're on a mission to bring unprecedented clarity, efficiency, and trust to businesses managing distributed workforces.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <motion.button
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => navigate('/pricing')}
                    className="w-full sm:w-auto justify-center font-semibold text-sm px-7 py-3 rounded-full inline-flex items-center gap-2 transition-shadow duration-300 cursor-pointer shadow-md"
                    style={{ backgroundColor: '#534360', color: '#FFFFFF' }}
                  >
                    <span>Start Free Trial</span>
                    <FiArrowRight size={15} />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => navigate('/contact')}
                    className="hidden sm:inline-flex justify-center font-semibold text-sm px-7 py-3 rounded-full items-center gap-2 transition-all duration-300 cursor-pointer shadow-sm"
                    style={{
                      backgroundColor: '#FFFFFF',
                      color: '#1A161D',
                      border: '1px solid rgba(83, 67, 96, 0.14)',
                    }}
                  >
                    Book a Live Demo
                  </motion.button>
                </div>
              </motion.div>

              {/* Right Column: Card */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="w-full bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-xl"
                style={{ border: '1px solid rgba(83, 67, 96, 0.08)' }}
              >
                {/* Mobile Card Layout */}
                <div className="sm:hidden">
                  <div className="rounded-xl overflow-hidden mb-3">
                    <img
                      src={fieldOpsHero}
                      alt="Rohan Mehta — Field Operations"
                      className="w-full h-52 object-cover object-top block"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-left">
                      <div className="text-sm font-bold leading-snug" style={{ color: '#1A161D' }}>
                        Rohan Mehta
                      </div>
                      <div className="text-xs" style={{ color: '#554E5A' }}>
                        98.4% Visit Completion
                      </div>
                    </div>
                    <span
                      className="px-3 py-1 rounded-full text-[11px] font-semibold flex-shrink-0"
                      style={{ backgroundColor: '#CEA72C', color: '#1A161D' }}
                    >
                      Verified
                    </span>
                  </div>
                </div>

                {/* Desktop Card Layout */}
                <div className="hidden sm:grid grid-cols-[1.05fr_0.95fr] gap-5 items-center">
                  <div
                    className="rounded-full overflow-hidden aspect-[3/4] max-h-[340px] w-full mx-auto shadow-md"
                    style={{ border: '2px solid rgba(206, 167, 44, 0.45)' }}
                  >
                    <img
                      src={fieldOpsHero}
                      alt="Rohan Mehta — Field Operations"
                      className="w-full h-full object-cover object-top block"
                    />
                  </div>

                  <div className="flex flex-col gap-3">
                    {/* Stat 1 */}
                    <div
                      className="rounded-xl p-4 flex items-center justify-between gap-3"
                      style={{ backgroundColor: '#FAF7F9', border: '1px solid rgba(83, 67, 96, 0.06)' }}
                    >
                      <div className="text-left">
                        <div className="text-[10px] font-semibold uppercase tracking-wider mb-0.5" style={{ color: '#554E5A' }}>
                          Visit Completion
                        </div>
                        <div className="text-2xl font-bold leading-tight" style={{ color: '#534360' }}>
                          98.4%
                        </div>
                      </div>
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: '#E9DFAF', color: '#8C7014' }}
                      >
                        <FaCheckCircle size={15} />
                      </div>
                    </div>

                    {/* Stat 2 (Highlighted Purple Card) */}
                    <div className="rounded-xl p-4 text-left shadow-md" style={{ backgroundColor: '#534360' }}>
                      <div className="text-[10px] font-semibold uppercase tracking-wider mb-1" style={{ color: '#CEA72C' }}>
                        Live Telemetry
                      </div>
                      <div className="text-base font-bold text-white leading-snug">
                        Rohan Mehta
                      </div>
                      <div className="text-xs mt-0.5" style={{ color: '#EDD3FA' }}>
                        Apex Retail Hub • Verified
                      </div>
                    </div>

                    {/* Stat 3 */}
                    <div
                      className="rounded-xl p-4 flex items-center gap-3 text-left"
                      style={{ backgroundColor: '#FAF7F9', border: '1px solid rgba(83, 67, 96, 0.06)' }}
                    >
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: '#EDE6EA', color: '#534360' }}
                      >
                        <FaRoute size={14} />
                      </div>
                      <div>
                        <div className="text-sm font-bold leading-snug" style={{ color: '#1A161D' }}>
                          14 Active Routes
                        </div>
                        <div className="text-xs" style={{ color: '#554E5A' }}>
                          Updated 12s ago
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 2. Our Story Section */}
        <section className="py-5 sm:py-16 md:py-24 overflow-hidden bg-white relative">
          <div className="container-custom max-w-6xl relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-8 lg:gap-16 items-center">

              {/* Left Column (Desktop Card) */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="hidden lg:block w-full rounded-3xl p-7"
                style={{
                  backgroundColor: '#F8F2F5',
                  border: '1px solid rgba(83, 67, 96, 0.08)',
                }}
              >
                <div
                  className="w-full max-w-[320px] mx-auto aspect-square rounded-full overflow-hidden shadow-lg"
                  style={{ border: '3px solid #FFFFFF' }}
                >
                  <img
                    src={aboutImage}
                    alt="Team collaborating"
                    className="w-full h-full object-cover object-center block"
                  />
                </div>

                <div
                  className="mt-6 rounded-2xl px-5 py-4 flex items-center justify-between gap-4 shadow-md"
                  style={{ backgroundColor: '#1A181A' }}
                >
                  <div className="text-left">
                    <div className="text-[10px] font-semibold uppercase tracking-wider mb-0.5" style={{ color: '#CEA72C' }}>
                      Update Speed
                    </div>
                    <div className="text-lg font-bold text-white leading-tight">
                      Real-Time Sync
                    </div>
                  </div>
                  <span
                    className="px-3 py-1 rounded-full text-xs font-semibold flex-shrink-0"
                    style={{ backgroundColor: '#CEA72C', color: '#1A161D' }}
                  >
                    Live GPS
                  </span>
                </div>
              </motion.div>

              {/* Right Column: Text & Features */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="text-left"
              >
                <div className="mb-1 sm:mb-2">
                  <Kicker color="#534360">Our Story</Kicker>
                </div>
                <h2 className="text-xl sm:text-3xl lg:text-[2.5rem] font-bold mb-4 sm:mb-5" style={{ lineHeight: '1.2', color: '#1A161D' }}>
                  Empowering Field Teams
                  <span className="block mt-1" style={{ color: '#534360' }}>With Absolute Clarity</span>
                </h2>
                <p className="text-xs sm:text-base leading-snug sm:leading-relaxed mb-3 sm:mb-5 lg:mb-6" style={{ color: '#554E5A' }}>
                  We built Team Trackify to eliminate the endless &ldquo;Where are you?&rdquo; phone calls, clunky spreadsheets, and guesswork in field operations. Our goal is to give teams and managers complete visibility without micromanagement.
                </p>

                {/* Mobile Image */}
                <div className="lg:hidden rounded-2xl overflow-hidden mb-3 shadow-md">
                  <img
                    src={aboutImage}
                    alt="Team collaborating"
                    className="w-full h-40 object-cover object-center block"
                  />
                </div>

                <ul className="space-y-1.5 sm:space-y-3.5 pl-0 m-0 list-none">
                  {empowermentList.map((item, index) => (
                    <li key={index} className="flex items-center gap-2.5 sm:gap-3">
                      <FaCheckCircle size={14} className="flex-shrink-0" style={{ color: '#534360' }} />
                      <span className="text-xs sm:text-[15px] font-medium leading-tight sm:leading-snug" style={{ color: '#1A161D' }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

            </div>
          </div>
        </section>

        {/* 3. By the Numbers */}
        <section className="py-8 sm:py-12 relative overflow-hidden" style={{ backgroundColor: '#EDE6EA' }}>
          <div className="container-custom max-w-6xl relative z-10">
            <div
              className="bg-white rounded-3xl p-4 sm:p-7 lg:p-8 shadow-md grid grid-cols-1 lg:grid-cols-[1.05fr_1.1fr_1.15fr] gap-3 sm:gap-6 lg:gap-8 items-center"
              style={{ border: '1px solid rgba(83, 67, 96, 0.08)' }}
            >
              {/* Left: Team Activity Mini Card (Desktop only) */}
              <div
                className="hidden lg:block rounded-2xl p-4"
                style={{
                  backgroundColor: '#FAF7F9',
                  border: '1px solid rgba(83, 67, 96, 0.1)',
                }}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-medium" style={{ color: '#554E5A' }}>
                    Team Activity
                  </span>
                  <span
                    className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold"
                    style={{ backgroundColor: '#CEA72C', color: '#1A161D' }}
                  >
                    Live
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                      style={{ backgroundColor: '#534360' }}
                    >
                      AS
                    </div>
                    <span className="text-sm font-bold" style={{ color: '#1A161D' }}>
                      Ananya S.
                    </span>
                  </div>
                  <span className="text-xs font-semibold" style={{ color: '#8C7014' }}>
                    98% Verified
                  </span>
                </div>
              </div>

              {/* Center: Title & Desc (Desktop) */}
              <div
                className="hidden lg:block text-left pl-6"
                style={{ borderLeft: '2px solid #534360' }}
              >
                <h2 className="text-xl font-bold mb-1.5 leading-snug" style={{ color: '#1A161D' }}>
                  Our Growing Traction
                </h2>
                <p className="mb-0 text-xs leading-relaxed" style={{ color: '#554E5A' }}>
                  Trusted by organizations transforming field operations and boosting efficiency across the industry.
                </p>
              </div>

              {/* Mobile Heading */}
              <h2 className="lg:hidden text-lg font-bold text-left mb-0 whitespace-nowrap" style={{ color: '#1A161D' }}>
                Our Growing Traction
              </h2>

              {/* Right: 3 Stats */}
              <div className="grid grid-cols-3 gap-4 sm:gap-6 text-left">
                {stats.slice(0, 3).map((s, index) => (
                  <div key={index}>
                    <div
                      className="text-xl sm:text-2xl lg:text-[26px] font-bold leading-tight"
                      style={{ color: index === 2 ? '#8C7014' : '#534360' }}
                    >
                      <Counter value={s.value} suffix={s.suffix} decimals={s.decimals} />
                    </div>
                    <div className="text-[11px] sm:text-xs font-medium mt-0.5 whitespace-nowrap" style={{ color: '#554E5A' }}>
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Our Values Grid */}
        <section className="py-8 sm:py-14 md:py-20" style={{ backgroundColor: '#FAF6F8' }}>
          <div className="container-custom max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-left sm:text-center mb-6 sm:mb-12 max-w-2xl sm:mx-auto"
            >
              <div className="sm:hidden text-[11px] font-bold uppercase tracking-widest mb-1.5" style={{ color: '#534360' }}>
                Our Pillars
              </div>
              <div className="hidden sm:block">
                <Kicker color="#534360" center>Our Pillars</Kicker>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-0 sm:mb-4" style={{ lineHeight: '1.2', color: '#1A161D' }}>
                The Principles That Guide <br className="hidden sm:block" />
                <span style={{ color: '#534360' }}>Everything We Do</span>
              </h2>
              <p className="hidden sm:block text-sm md:text-[15px] leading-relaxed px-4 mb-0" style={{ color: '#554E5A' }}>
                We believe in empowering field teams with tools that make their jobs easier, not harder, building trust through clear and reliable information.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-6">
              {values.map((value, index) => {
                const isGold = index % 2 === 1;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                    whileHover={{ y: -3 }}
                    className="bg-white rounded-2xl p-4 sm:p-6 md:p-7 shadow-sm transition-all duration-300 text-left"
                    style={{ border: '1px solid rgba(83, 67, 96, 0.1)' }}
                  >
                    <div className="flex items-start gap-3.5 sm:gap-5">
                      <div
                        className="w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-xs sm:text-sm mt-0.5"
                        style={{
                          backgroundColor: isGold ? '#CEA72C' : '#534360',
                          color: isGold ? '#1A161D' : '#FFFFFF',
                        }}
                      >
                        0{index + 1}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm sm:text-lg font-bold leading-snug mb-1 sm:mb-2" style={{ color: '#1A161D' }}>
                          {value.title}
                        </h3>
                        <p className="mb-0 text-xs sm:text-sm leading-snug sm:leading-relaxed" style={{ color: '#554E5A' }}>
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4.5 Built for the Real World */}
        <section className="py-10 sm:py-16 md:py-24 overflow-hidden relative" style={{ backgroundColor: '#F6EFF3' }}>
          <div className="container-custom max-w-6xl relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-14 items-center">

              {/* Left Side: Staggered Cards (Desktop) / Stacked Horizontal Cards (Mobile) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="order-2 lg:order-1 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 items-center"
              >
                {/* Card 1: Battery Optimized */}
                <div
                  className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm sm:shadow-md text-left flex sm:block items-center gap-3.5"
                  style={{ border: '1px solid rgba(83, 67, 96, 0.1)' }}
                >
                  <div
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center flex-shrink-0 sm:mb-4"
                    style={{ backgroundColor: '#E9DFAF', color: '#8C7014' }}
                  >
                    <BatteryChargingFullIcon sx={{ fontSize: 20 }} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-0.5 sm:mb-1.5 text-sm sm:text-base" style={{ color: '#1A161D' }}>
                      Battery Optimized
                    </h4>
                    <p className="mb-0 text-xs sm:text-[13px] leading-snug sm:leading-relaxed" style={{ color: '#554E5A' }}>
                      <span className="sm:hidden">Minimal drain on mobile devices.</span>
                      <span className="hidden sm:inline">Minimal drain on mobile devices during full shifts.</span>
                    </p>
                  </div>
                </div>

                {/* Right Column: Offline Mode & Privacy First */}
                <div className="flex flex-col gap-3 sm:gap-4">
                  <div
                    className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm sm:shadow-md text-left flex sm:block items-center gap-3.5"
                    style={{ border: '1px solid rgba(83, 67, 96, 0.1)' }}
                  >
                    <div
                      className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center flex-shrink-0 sm:mb-4"
                      style={{ backgroundColor: '#EDE6EA', color: '#534360' }}
                    >
                      <WifiOffIcon sx={{ fontSize: 19 }} />
                    </div>
                    <div>
                      <h4 className="font-bold mb-0.5 sm:mb-1.5 text-sm sm:text-base" style={{ color: '#1A161D' }}>
                        Offline Mode
                      </h4>
                      <p className="mb-0 text-xs sm:text-[13px] leading-snug sm:leading-relaxed" style={{ color: '#554E5A' }}>
                        <span className="sm:hidden">Keeps tracking even when signal drops.</span>
                        <span className="hidden sm:inline">Keeps tracking even when signal drops temporarily.</span>
                      </p>
                    </div>
                  </div>

                  <div
                    className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm sm:shadow-md text-left flex sm:block items-center gap-3.5"
                    style={{ border: '1px solid rgba(83, 67, 96, 0.1)' }}
                  >
                    <div
                      className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center flex-shrink-0 sm:mb-4"
                      style={{ backgroundColor: '#EDE6EA', color: '#534360' }}
                    >
                      <PrivacyTipIcon sx={{ fontSize: 19 }} />
                    </div>
                    <div>
                      <h4 className="font-bold mb-0.5 sm:mb-1.5 text-sm sm:text-base" style={{ color: '#1A161D' }}>
                        Privacy First
                      </h4>
                      <p className="mb-0 text-xs sm:text-[13px] leading-snug sm:leading-relaxed" style={{ color: '#554E5A' }}>
                        Tracking stops automatically when shifts end.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right Side: Text Content */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="order-1 lg:order-2 text-left lg:pl-6"
              >
                <div className="sm:hidden text-[11px] font-bold uppercase tracking-widest mb-1.5" style={{ color: '#534360' }}>
                  Our Approach
                </div>
                <div className="hidden sm:block mb-2">
                  <Kicker color="#534360">Our Approach</Kicker>
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4" style={{ lineHeight: '1.2', color: '#1A161D' }}>
                  Built specifically for the <br className="hidden sm:block" />
                  people on the ground.
                </h2>
                <p className="text-xs sm:text-[15px] leading-relaxed mb-0 sm:mb-7 max-w-[480px]" style={{ color: '#554E5A' }}>
                  <span className="sm:hidden">Lightweight, battery-friendly, and never gets in the way of getting the job done.</span>
                  <span className="hidden sm:inline">Most management software is built for people sitting behind desks. We built Team Trackify specifically for the people actually out in the field. Lightweight, battery-friendly, and never gets in the way of getting the job done.</span>
                </p>

                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate('/pricing')}
                  className="hidden sm:inline-flex font-semibold text-sm px-7 py-3 rounded-full items-center justify-center gap-2 transition-shadow duration-300 shadow-md cursor-pointer"
                  style={{ backgroundColor: '#534360', color: '#FFFFFF' }}
                >
                  <span>Get Started</span>
                  <FiArrowRight size={15} />
                </motion.button>
              </motion.div>

              {/* Mobile Full-Width CTA */}
              <div className="order-3 lg:hidden">
                <button
                  onClick={() => navigate('/pricing')}
                  className="w-full py-3 rounded-full font-semibold text-sm text-white text-center cursor-pointer shadow-md"
                  style={{ backgroundColor: '#534360' }}
                >
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </section>


        {/* 6. App Download CTA Section */}
        <section className="py-10 sm:py-16" style={{ backgroundColor: '#FAF6F8' }}>
          <div className="container-custom max-w-[1400px]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl px-4 py-7 sm:px-10 sm:py-12 md:py-14 text-center shadow-xl"
              style={{
                background: 'linear-gradient(115deg, #534360 0%, #3F3349 55%, #2D2A2E 100%)',
              }}
            >
              <div className="mb-4 sm:mb-5">
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-3.5 rounded-full text-[10px] sm:text-xs font-semibold whitespace-nowrap"
                  style={{
                    backgroundColor: 'rgba(26, 22, 29, 0.55)',
                    border: '1px solid rgba(206, 167, 44, 0.45)',
                    color: '#CEA72C',
                  }}
                >
                  <span>📱</span>
                  <span>Get The Mobile Application</span>
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-3 sm:mb-4 leading-tight" style={{ color: '#FFFFFF' }}>
                Take Team <br className="sm:hidden" />
                Trackify <span style={{ color: '#CEA72C' }}>With You</span>
              </h2>

              <p className="text-xs sm:text-sm md:text-base max-w-xl mx-auto leading-relaxed mb-6 sm:mb-8" style={{ color: '#EDD3FA' }}>
                <span className="sm:hidden">Instant GPS check-in and offline-ready route tracking on iOS and Android.</span>
                <span className="hidden sm:inline">Equip your field team on iOS and Android with instant GPS check-ins and offline-ready route tracking.</span>
              </p>

              <div className="flex flex-row justify-center items-center gap-2.5 sm:gap-4">
                <a
                  href="https://apps.apple.com/in/app/team-trackify/id6744400871"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 sm:gap-3 rounded-full px-3 py-2.5 sm:px-6 sm:py-3 transition-transform hover:scale-[1.03] no-underline shadow-md"
                  style={{ backgroundColor: '#CEA72C', color: '#1A161D' }}
                >
                  <FaApple className="text-base sm:text-xl flex-shrink-0" />
                  <div className="text-left">
                    <div className="hidden sm:block text-[9px] uppercase tracking-wider opacity-80 leading-none mb-0.5">Download on the</div>
                    <div className="text-xs sm:text-sm font-bold leading-none whitespace-nowrap">App Store</div>
                  </div>
                </a>

                <a
                  href="https://play.google.com/store/apps/details?id=com.whc_tracking"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 sm:gap-3 rounded-full px-3 py-2.5 sm:px-6 sm:py-3 transition-transform hover:scale-[1.03] no-underline shadow-md"
                  style={{
                    backgroundColor: '#282628',
                    color: '#FFFFFF',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                  }}
                >
                  <FaGooglePlay className="text-sm sm:text-lg flex-shrink-0" style={{ color: '#CEA72C' }} />
                  <div className="text-left">
                    <div className="hidden sm:block text-[9px] uppercase tracking-wider text-gray-300 leading-none mb-0.5">GET IT ON</div>
                    <div className="text-xs sm:text-sm font-bold leading-none whitespace-nowrap">Google Play</div>
                  </div>
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
        <ScrollToTopButton />
      </div>
    </ThemeProvider>
  );
};

export default About;
