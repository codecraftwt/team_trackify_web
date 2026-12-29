import { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import ScrollToTopButton from '../components/common/ScrollToTopButton';
import {
  Card,
  CardContent,
  Box,
  Typography,
  Button,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Grid,
  Paper,
  Skeleton,
  alpha,
  useTheme,
  useMediaQuery,
  ThemeProvider,
  createTheme,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  InputAdornment,
  IconButton,
} from '@mui/material';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import StarIcon from '@mui/icons-material/Star';
import SettingsIcon from '@mui/icons-material/Settings';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import BoltIcon from '@mui/icons-material/Bolt';
import BusinessIcon from '@mui/icons-material/Business';
import InventoryIcon from '@mui/icons-material/Inventory';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import BuildIcon from '@mui/icons-material/Build';
import CloseIcon from '@mui/icons-material/Close';
import GroupIcon from '@mui/icons-material/Group';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { FaCheck, FaTimes, FaCheckCircle, FaTag, FaCopy, FaBolt, FaLayerGroup } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import { getAvailablePlans } from '../redux/slices/planSlice';

const Kicker = ({ children, color, center, className = "mb-3" }) => (
  <div className={`flex items-center gap-2 ${className} ${center ? 'justify-center' : ''}`}>
    <span className="w-6 h-0.5 rounded-full" style={{ backgroundColor: color }} />
    <span className="text-xs font-bold uppercase tracking-widest" style={{ color }}>
      {children}
    </span>
    <span className="w-6 h-0.5 rounded-full" style={{ backgroundColor: color }} />
  </div>
);

const PlanCardSkeleton = ({ isCustom = false, index = 0 }) => (
  <div
    className="w-full rounded-2xl p-4 sm:p-6 flex flex-col justify-between shadow-xl tf-skeleton-card"
    style={{
      backgroundColor: isCustom ? '#1A161D' : '#534360',
      border: '1.5px solid #CEA72C',
      animationDelay: `${index * 0.18}s`,
    }}
  >
      <div>
        {/* Mobile Skeleton Header */}
        <div className="flex sm:hidden items-center justify-between gap-2 mb-3">
          <Skeleton variant="text" width="45%" height={22} sx={{ bgcolor: 'rgba(255,255,255,0.14)' }} />
          <Skeleton variant="text" width="25%" height={24} sx={{ bgcolor: 'rgba(206, 167, 44, 0.32)' }} />
        </div>

        {/* Desktop Skeleton Header & Price */}
        <div className="hidden sm:block">
          <Skeleton variant="text" width="52%" height={24} sx={{ mb: 1, bgcolor: 'rgba(255,255,255,0.14)' }} />
          <Skeleton variant="text" width="44%" height={38} sx={{ mb: 1.5, bgcolor: 'rgba(206, 167, 44, 0.32)' }} />
          <div className="my-4" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.12)' }} />
        </div>

        {/* Features Skeleton */}
        <div className="space-y-2 mb-4 sm:mb-6">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <Skeleton variant="circular" width={14} height={14} sx={{ flexShrink: 0, bgcolor: 'rgba(206, 167, 44, 0.35)' }} />
              <Skeleton variant="text" width={item % 2 === 0 ? '72%' : '86%'} height={16} sx={{ bgcolor: 'rgba(255,255,255,0.12)' }} />
            </div>
          ))}
        </div>
      </div>

      {/* Button Skeleton */}
      <Skeleton variant="rounded" width="100%" height={38} sx={{ borderRadius: '9999px', bgcolor: 'rgba(206, 167, 44, 0.35)' }} />
  </div>
);

const AutoScrollFeatures = ({ features, limitations, checkColor, featureColor, subColor, isDark }) => {
  const listRef = useRef(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    let direction = 1;
    let pauseUntil = Date.now() + 1200;
    let timerId;

    const tick = () => {
      if (!pausedRef.current && el.scrollHeight > el.clientHeight + 2) {
        const now = Date.now();
        if (now >= pauseUntil) {
          const maxScroll = el.scrollHeight - el.clientHeight;
          el.scrollTop += direction;
          if (direction === 1 && el.scrollTop >= maxScroll - 1) {
            direction = -1;
            pauseUntil = now + 1500;
          } else if (direction === -1 && el.scrollTop <= 0) {
            direction = 1;
            pauseUntil = now + 1500;
          }
        }
      }
      timerId = setTimeout(tick, 40);
    };

    timerId = setTimeout(tick, 40);
    return () => clearTimeout(timerId);
  }, [features, limitations]);

  return (
    <ul
      ref={listRef}
      onMouseEnter={() => { pausedRef.current = true; }}
      onMouseLeave={() => { pausedRef.current = false; }}
      onTouchStart={() => { pausedRef.current = true; }}
      onTouchEnd={() => { pausedRef.current = false; }}
      className={`space-y-1.5 sm:space-y-2.5 p-0 m-0 list-none mb-4 sm:mb-6 max-h-[108px] sm:max-h-[126px] overflow-y-auto pr-2 ${isDark ? 'tf-plan-scroll-dark' : 'tf-plan-scroll'}`}
    >
      {features.map((feature, i) => (
        <li key={i} className="flex items-start gap-2 text-left">
          <FaCheckCircle
            size={13}
            className="flex-shrink-0 mt-0.5"
            style={{ color: checkColor }}
          />
          <span className="text-xs sm:text-[13px] leading-snug" style={{ color: featureColor }}>
            {feature}
          </span>
        </li>
      ))}
      {limitations?.map((lim, i) => (
        <li key={`lim-${i}`} className="flex items-start gap-2 text-left opacity-50">
          <FaCheckCircle
            size={13}
            className="flex-shrink-0 mt-0.5"
            style={{ color: subColor }}
          />
          <span className="text-xs sm:text-[13px] leading-snug" style={{ color: subColor }}>
            {lim}
          </span>
        </li>
      ))}
    </ul>
  );
};

const CouponSection = () => {
  const [copied, setCopied] = useState(false);
  const [discount, setDiscount] = useState(0);
  const [promoCode, setPromoCode] = useState('TRACKF20');
  const [isCut, setIsCut] = useState(false);
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.4 });

  useEffect(() => {
    if (!isInView) return;

    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const randomCode = () => {
      let suffix = '';
      for (let i = 0; i < 3; i += 1) {
        suffix += chars[Math.floor(Math.random() * chars.length)];
      }
      return `TRACK${suffix}`;
    };

    let cancelled = false;
    let intervalId = null;
    let cutTimeoutId = null;
    let loopTimeoutId = null;

    const runCycle = () => {
      if (cancelled) return;
      let current = 0;
      setDiscount(0);
      setIsCut(false);
      setPromoCode(randomCode());

      intervalId = setInterval(() => {
        if (cancelled) return;
        current += 10;
        if (current <= 100) {
          setDiscount(current);
          setPromoCode(current === 100 ? 'TRACKF20' : randomCode());
        }
        if (current >= 100) {
          clearInterval(intervalId);
          intervalId = null;
          cutTimeoutId = setTimeout(() => {
            if (cancelled) return;
            setIsCut(true);
            loopTimeoutId = setTimeout(() => {
              if (!cancelled) runCycle();
            }, 1800);
          }, 150);
        }
      }, 500);
    };

    runCycle();

    return () => {
      cancelled = true;
      if (intervalId) clearInterval(intervalId);
      if (cutTimeoutId) clearTimeout(cutTimeoutId);
      if (loopTimeoutId) clearTimeout(loopTimeoutId);
    };
  }, [isInView]);

  const handleCopy = () => {
    navigator.clipboard.writeText(promoCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const couponPoints = [
    {
      icon: <FaCheckCircle size={15} />,
      title: 'Available on All Plans',
      desc: 'From our Basic starter plan to fully customized Enterprise solutions, coupons apply to all options.',
    },
    {
      icon: <FaLayerGroup size={14} />,
      title: 'Stackable with Discounts',
      desc: 'Our promo codes can be combined with existing annual billing discounts for maximum savings.',
    },
    {
      icon: <FaBolt size={14} />,
      title: 'Simple One-Click Activation',
      desc: 'Just enter your promo code at the checkout page. The discount updates your payment amount instantly.',
    },
  ];

  return (
    <section className="pt-8 pb-6 sm:min-h-screen sm:flex sm:items-center sm:py-16 md:py-20 relative overflow-hidden" style={{ backgroundColor: '#FAF6F8' }}>
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-12 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-left"
          >
            <div className="flex items-center gap-2 mb-2.5 sm:mb-3">
              <span className="w-5 h-0.5 rounded-full" style={{ backgroundColor: '#534360' }} />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest" style={{ color: '#534360' }}>
                Special Promotions
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4" style={{ lineHeight: '1.2', color: '#1A161D' }}>
              Have a Coupon Code?<br />
              <span style={{ color: '#534360' }}>Save on Every Plan!</span>
            </h2>
            <p className="text-xs sm:text-sm md:text-base mb-6 sm:mb-8 leading-relaxed max-w-xl" style={{ color: '#554E5A' }}>
              Whether you're starting small or scaling up, our promotional discounts apply across all tiers to help you unlock maximum value.
            </p>

            <ul className="space-y-4 sm:space-y-5 p-0 m-0 list-none">
              {couponPoints.map((point, index) => (
                <li key={index} className="flex items-start gap-3.5">
                  <div
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: '#EDE6EA', color: '#534360' }}
                  >
                    {point.icon}
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-bold mb-0.5" style={{ color: '#1A161D' }}>
                      {point.title}
                    </h4>
                    <p className="mb-0 text-xs sm:text-sm leading-relaxed" style={{ color: '#554E5A' }}>
                      {point.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Column */}
          <motion.div
            ref={cardRef}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div
              className="relative text-center"
              style={{ filter: 'drop-shadow(0 14px 28px rgba(26, 22, 29, 0.18))' }}
            >
              {/* Top Half of Coupon Card */}
              <motion.div
                animate={isCut ? { y: -12, rotate: -1.5 } : { y: 0, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                style={{
                  WebkitMaskImage:
                    'radial-gradient(circle 12px at 0 100%, transparent 12px, #000 12.5px), radial-gradient(circle 12px at 100% 100%, transparent 12px, #000 12.5px)',
                  WebkitMaskSize: '51% 100%, 51% 100%',
                  WebkitMaskPosition: 'left top, right top',
                  WebkitMaskRepeat: 'no-repeat, no-repeat',
                  maskImage:
                    'radial-gradient(circle 12px at 0 100%, transparent 12px, #000 12.5px), radial-gradient(circle 12px at 100% 100%, transparent 12px, #000 12.5px)',
                  maskSize: '51% 100%, 51% 100%',
                  maskPosition: 'left top, right top',
                  maskRepeat: 'no-repeat, no-repeat',
                }}
              >
                <div
                  className="relative rounded-t-2xl px-7 pt-6 pb-4 sm:px-9 sm:pt-8 sm:pb-5 overflow-hidden"
                  style={{
                    background: 'linear-gradient(135deg, #534360 0%, #3F3349 100%)',
                    borderTop: '1px solid rgba(206, 167, 44, 0.45)',
                    borderBottom: '2px dashed rgba(206, 167, 44, 0.5)',
                    WebkitMaskImage:
                      'radial-gradient(circle 4.5px at 0 9px, transparent 4.5px, #000 5px), radial-gradient(circle 4.5px at 100% 9px, transparent 4.5px, #000 5px)',
                    WebkitMaskSize: '51% 18px, 51% 18px',
                    WebkitMaskPosition: 'left top, right top',
                    WebkitMaskRepeat: 'repeat-y, repeat-y',
                    maskImage:
                      'radial-gradient(circle 4.5px at 0 9px, transparent 4.5px, #000 5px), radial-gradient(circle 4.5px at 100% 9px, transparent 4.5px, #000 5px)',
                    maskSize: '51% 18px, 51% 18px',
                    maskPosition: 'left top, right top',
                    maskRepeat: 'repeat-y, repeat-y',
                  }}
                >
                  <div className="mb-3">
                    <span
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold"
                      style={{ backgroundColor: '#CEA72C', color: '#1A161D' }}
                    >
                      <FaTag size={10} />
                      <span>Limited Offer</span>
                    </span>
                  </div>

                  <div className="text-xs font-bold uppercase tracking-widest mb-1.5" style={{ color: '#EDD3FA' }}>
                    WELCOME OFFER
                  </div>

                  <div className="text-4xl sm:text-5xl font-extrabold mb-2 tracking-tight tabular-nums" style={{ color: '#CEA72C' }}>
                    {discount}% OFF
                  </div>

                  <p className="mb-0 text-xs sm:text-sm leading-relaxed" style={{ color: '#EDD3FA' }}>
                    Apply on any plan at checkout! Limited time offer.
                  </p>
                </div>
              </motion.div>

              {/* Bottom Half of Coupon Card */}
              <motion.div
                animate={isCut ? { y: 12, rotate: 1.5 } : { y: 0, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                style={{
                  WebkitMaskImage:
                    'radial-gradient(circle 12px at 0 0, transparent 12px, #000 12.5px), radial-gradient(circle 12px at 100% 0, transparent 12px, #000 12.5px)',
                  WebkitMaskSize: '51% 100%, 51% 100%',
                  WebkitMaskPosition: 'left top, right top',
                  WebkitMaskRepeat: 'no-repeat, no-repeat',
                  maskImage:
                    'radial-gradient(circle 12px at 0 0, transparent 12px, #000 12.5px), radial-gradient(circle 12px at 100% 0, transparent 12px, #000 12.5px)',
                  maskSize: '51% 100%, 51% 100%',
                  maskPosition: 'left top, right top',
                  maskRepeat: 'no-repeat, no-repeat',
                }}
              >
                <div
                  className="relative rounded-b-2xl px-7 pt-4 pb-6 sm:px-9 sm:pt-5 sm:pb-8 overflow-hidden"
                  style={{
                    background: 'linear-gradient(135deg, #3F3349 0%, #2D2A2E 100%)',
                    borderBottom: '1px solid rgba(206, 167, 44, 0.45)',
                    WebkitMaskImage:
                      'radial-gradient(circle 4.5px at 0 9px, transparent 4.5px, #000 5px), radial-gradient(circle 4.5px at 100% 9px, transparent 4.5px, #000 5px)',
                    WebkitMaskSize: '51% 18px, 51% 18px',
                    WebkitMaskPosition: 'left top, right top',
                    WebkitMaskRepeat: 'repeat-y, repeat-y',
                    maskImage:
                      'radial-gradient(circle 4.5px at 0 9px, transparent 4.5px, #000 5px), radial-gradient(circle 4.5px at 100% 9px, transparent 4.5px, #000 5px)',
                    maskSize: '51% 18px, 51% 18px',
                    maskPosition: 'left top, right top',
                    maskRepeat: 'repeat-y, repeat-y',
                  }}
                >

                <div
                  className="rounded-2xl p-3.5 mb-3"
                  style={{
                    backgroundColor: 'rgba(26, 22, 29, 0.55)',
                    border: '1px dashed rgba(206, 167, 44, 0.45)',
                  }}
                >
                  <div className="text-[10px] font-semibold uppercase tracking-widest mb-1" style={{ color: '#EDD3FA' }}>
                    YOUR PROMO CODE
                  </div>
                  <div className="text-xl sm:text-2xl font-bold tracking-widest font-mono" style={{ color: '#FFFFFF' }}>
                    {promoCode}
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleCopy}
                  className="w-full font-semibold text-sm py-3 rounded-full flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer shadow-md"
                  style={{
                    backgroundColor: copied ? '#10b981' : '#CEA72C',
                    color: copied ? '#FFFFFF' : '#1A161D',
                  }}
                >
                  <FaCopy size={13} />
                  <span>{copied ? 'Code Copied!' : 'Copy Code'}</span>
                </motion.button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
const StackedPlanCard = ({ index, totalPlans, isDesktop, scrollY, children }) => {
  const row = Math.floor(index / 4);
  const rowCount = Math.min(4, Math.max(1, totalPlans - row * 4));
  const col = index % 4;
  const mid = (rowCount - 1) / 2;
  const canStack = isDesktop && totalPlans > 1;
  const isExtra = canStack && index >= 4;

  const targetX = canStack ? (mid - col) * 295 : 0;
  const targetY = canStack ? -row * 340 + (isExtra ? 0 : Math.abs(col - mid) * 3) : 0;
  const targetRot = canStack ? (isExtra ? 0 : (col - mid) * 3.5) : 0;

  const x = useTransform(scrollY, [0, 260], [targetX, 0]);
  const y = useTransform(scrollY, [0, 260], [targetY, 0]);
  const rotate = useTransform(scrollY, [0, 260], [targetRot, 0]);
  const scale = useTransform(scrollY, [0, 260], [canStack ? (isExtra ? 0.88 : 0.94) : 1, 1]);
  const opacity = useTransform(scrollY, [0, 140], [isExtra ? 0 : 1, 1]);

  return (
    <motion.div
      style={{
        x,
        y,
        rotate,
        scale,
        opacity,
        zIndex: canStack ? (isExtra ? 0 : 10 - Math.round(Math.abs(col - mid))) : 1,
      }}
      className="w-full sm:w-[48%] lg:w-[23.5%] max-w-sm flex"
    >
      {children}
    </motion.div>
  );
};

const Pricing = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const baseTheme = useTheme();
  const isDesktop = useMediaQuery('(min-width:1024px)');
  const { scrollY } = useScroll();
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
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const [billingCycle, setBillingCycle] = useState('monthly');
  const [loading, setLoading] = useState(true);
  const [expandedFaq, setExpandedFaq] = useState(false);
  const [basePriceData, setBasePriceData] = useState(null);

  const [customPlanModalOpen, setCustomPlanModalOpen] = useState(false);
  const [customPlanData, setCustomPlanData] = useState({
    userLimit: '2',
    duration: '2',
    durationUnit: 'months'
  });

  const handleFaqChange = (panel) => (event, isExpanded) => {
    setExpandedFaq(isExpanded ? panel : false);
  };

  const { availablePlans = [] } = useSelector((state) => state.plan || {});



  const getPlanIcon = (planName) => {
    const name = planName?.toLowerCase() || '';
    if (name.includes('starter') || name.includes('basic')) return <RocketLaunchIcon sx={{ fontSize: 24 }} />;
    if (name.includes('growth') || name.includes('pro')) return <BoltIcon sx={{ fontSize: 24 }} />;
    if (name.includes('enterprise') || name.includes('business')) return <BusinessIcon sx={{ fontSize: 24 }} />;
    return <InventoryIcon sx={{ fontSize: 24 }} />;
  };

  const getPlanColor = (planName) => {
    const name = planName?.toLowerCase() || '';
    if (name.includes('starter') || name.includes('basic')) return theme.palette.secondary.main;
    if (name.includes('growth') || name.includes('pro')) return theme.palette.primary.main;
    if (name.includes('enterprise') || name.includes('business')) return '#8b5cf6';
    return theme.palette.text.secondary;
  };

  const getPlanGradient = (planName) => {
    const name = planName?.toLowerCase() || '';
    if (name.includes('starter') || name.includes('basic')) return `linear-gradient(135deg, ${theme.palette.secondary.main}, ${theme.palette.secondary.light})`;
    if (name.includes('growth') || name.includes('pro')) return `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`;
    if (name.includes('enterprise') || name.includes('business')) return 'linear-gradient(135deg, #8b5cf6, #a78bfa)';
    return `linear-gradient(135deg, ${theme.palette.text.secondary}, ${theme.palette.grey[400]})`;
  };

  const renderDescription = (description) => {
    if (!description) return null;
    const parts = description.split(/\s-\s|-\s/);
    const startsWithDash = description.trim().startsWith('-');
    const cleanParts = parts.map(p => p.trim()).filter(Boolean);

    if (cleanParts.length === 1 && !startsWithDash) {
      return (
        <span style={{ display: 'block', textAlign: 'center' }}>
          {cleanParts[0]}
        </span>
      );
    }

    return (
      <div style={{ display: 'inline-block', textAlign: 'left' }}>
        {cleanParts.map((part, idx) => (
          <span key={idx} style={{ display: 'block' }}>
            {(idx > 0 || startsWithDash) ? `✓ ${part}` : part}
          </span>
        ))}
      </div>
    );
  };


  const subscriptionPlans = [
    ...availablePlans.map((plan) => {
      let parsedFeatures = Array.isArray(plan.points) && plan.points.length > 0
        ? plan.points
        : (plan.features || []);
      if ((!parsedFeatures || parsedFeatures.length === 0) && plan.description) {
        const parts = plan.description.split(/\s-\s|-\s/);
        parsedFeatures = parts.map(p => p.trim()).filter(Boolean);
      }
      return {
        id: plan._id,
        name: plan.name || 'Plan',
        description: plan.description || 'Plan description',
        monthlyPrice: plan.monthlyPrice || plan.price || 0,
        yearlyPrice: plan.yearlyPrice || (plan.price ? Math.round(plan.price * 10 * 0.8) : 0),
        duration: plan.duration || 'month',
        icon: plan.icon || getPlanIcon(plan.name),
        features: parsedFeatures,
        limitations: plan.limitations || [],
        popular: plan.popular || plan.name?.toLowerCase().includes('growth') || plan.name?.toLowerCase().includes('pro') || false,
        isRecommended: Boolean(plan.isRecommended),
        color: getPlanColor(plan.name),
        gradient: getPlanGradient(plan.name),
        maxUsers: plan.maxUsers || 10,
        minUsers: plan.minUsers || 1,
      };
    }),
    {
      id: 'custom',
      name: 'Custom Plan',
      description: 'Tailored pricing for enterprise-scale operations',
      monthlyPrice: null,
      yearlyPrice: null,
      isCustom: true,
      duration: 'custom',
      icon: <SettingsIcon sx={{ fontSize: 24 }} />,
      features: [
        'Flexible user limits',
        'Custom duration settings',
        'Personalized support',
        'Advanced reporting features'
      ],
      limitations: [],
      popular: false,
      isRecommended: false,
      color: '#9c27b0',
      gradient: 'linear-gradient(135deg, #9c27b0, #ab47bc)',
      maxUsers: 'Custom',
      minUsers: 'Custom',
    }
  ];

  useEffect(() => {
    const fetchPlans = async () => {
      setLoading(true);
      try {
        await dispatch(getAvailablePlans()).unwrap();
      } catch (error) {
        console.error('Failed to fetch plans:', error);
      } finally {
        setTimeout(() => setLoading(false), 800);
      }
    };

    const fetchBasePrice = async () => {
      try {
        const BASE_URL = import.meta.env.VITE_BASE_URL || "https://trackingapp-backend-6ny6.onrender.com/api";
        const response = await axios.get(`${BASE_URL}/plans/base-price/historypublic`);
        if (response.data?.success) {
          setBasePriceData(response.data);
        }
      } catch (error) {
        console.error("Error fetching base price history:", error);
      }
    };

    fetchPlans();
    fetchBasePrice();
  }, [dispatch]);



  const getPrice = (plan) => (billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice);
  const getSavings = (plan) => billingCycle === 'yearly' && plan.monthlyPrice ? (plan.monthlyPrice * 12) - plan.yearlyPrice : 0;

  const getButtonVariant = (plan) => plan.popular ? 'contained' : 'outlined';

  const getButtonStyles = (plan) => {
    const baseStyles = {
      py: 0.8,
      px: 1.5,
      fontSize: { xs: '0.7rem', sm: '0.75rem', md: '0.8rem' },
      fontWeight: 600,
      borderRadius: 1.5,
      textTransform: 'none',
      width: '100%',
      transition: 'all 0.3s ease',
    };
    if (plan.popular) {
      return {
        ...baseStyles,
        background: plan.gradient,
        color: 'white',
        border: 'none',
        '&:hover': { opacity: 0.9, transform: 'translateY(-2px)', boxShadow: `0 8px 16px -5px ${alpha(plan.color, 0.4)}` },
      };
    }
    return {
      ...baseStyles,
      bgcolor: 'transparent',
      color: plan.color,
      border: `2px solid ${plan.color}`,
      '&:hover': { bgcolor: alpha(plan.color, 0.05), transform: 'translateY(-2px)', boxShadow: `0 8px 16px -5px ${alpha(plan.color, 0.2)}` },
    };
  };

  const calculateCustomPlanPrice = () => {
    const users = parseInt(customPlanData.userLimit) || 0;
    const duration = parseInt(customPlanData.duration) || 0;
    const basePrice = basePriceData?.currentPrice || 0;
    const months = customPlanData.durationUnit === 'years' ? duration * 12 : duration;
    return users * basePrice * months;
  };

  const handleCustomPlanChange = (e) => {
    const { name, value } = e.target;
    setCustomPlanData(prev => ({ ...prev, [name]: value }));
  };

  const handleCustomPlanSubmit = () => {
    const plan = subscriptionPlans.find(p => p.id === 'custom' || p.isCustom);
    if (!plan) return;

    const price = calculateCustomPlanPrice();
    const selectedPlanData = {
      id: 'custom',
      name: 'Custom Plan',
      price: price,
      originalPrice: price,
      billingCycle: 'custom',
      duration: 'custom',
      maxUsers: customPlanData.userLimit,
      minUsers: customPlanData.userLimit,
      durationValue: customPlanData.duration,
      durationUnit: customPlanData.durationUnit,
      description: plan.description,
      features: plan.features,
      color: plan.color,
      isCustom: true,
    };

    sessionStorage.setItem('selectedPlan', JSON.stringify(selectedPlanData));
    navigate('/register', {
      state: {
        selectedPlan: selectedPlanData,
        fromPricing: true
      }
    });
  };

  const handleSelectPlan = (plan) => {
    if (plan.isCustom) {
      setCustomPlanModalOpen(true);
      return;
    }

    const selectedPlanData = {
      id: plan.id,
      name: plan.name,
      price: getPrice(plan),
      originalPrice: billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice,
      billingCycle: billingCycle,
      duration: billingCycle === 'monthly' ? 'month' : 'year',
      maxUsers: plan.maxUsers,
      minUsers: plan.minUsers,
      description: plan.description,
      features: plan.features,
      color: plan.color,
      isCustom: false,
    };

    sessionStorage.setItem('selectedPlan', JSON.stringify(selectedPlanData));
    navigate('/register', {
      state: {
        selectedPlan: selectedPlanData,
        fromPricing: true
      }
    });
  };

  const renderPlanCard = (plan, index, totalPlans = 4) => {
    const isRecommended = Boolean(plan.isRecommended);
    const isPopular = Boolean(plan.popular || plan.name?.toLowerCase().includes('standard'));
    const isCustom = plan.isCustom;
    const cardBg = isCustom ? '#1A161D' : '#534360';
    const cardBorder = '1.5px solid #CEA72C';
    const titleColor = '#FFFFFF';
    const priceColor = '#CEA72C';
    const subColor = '#EDD3FA';
    const checkColor = '#CEA72C';
    const featureColor = '#FFFFFF';
    const btnBg = '#CEA72C';
    const btnText = '#1A161D';

    return (
      <StackedPlanCard
        key={plan.id || index}
        index={index}
        totalPlans={totalPlans}
        isDesktop={isDesktop}
        scrollY={scrollY}
      >
        <div className="w-full flex">
          <div
            className={`relative overflow-hidden w-full rounded-2xl p-4 sm:p-6 flex flex-col justify-between transition-all duration-300 ${isPopular || isRecommended ? 'shadow-xl' : 'shadow-sm hover:shadow-md'}`}
            style={{
              backgroundColor: cardBg,
              border: cardBorder,
            }}
          >
            {isRecommended && (
              <div
                className="pointer-events-none absolute top-2.5 right-4 z-10 flex flex-col items-center"
                aria-hidden="true"
              >
                {/* Anchor pin/eyelet */}
                <span className="w-2 h-2 rounded-full bg-[#CEA72C] border border-[#1A161D] shadow-sm" />
                {/* Swaying string + hanging tag */}
                <div className="tf-hanging-tag flex flex-col items-center">
                  <span className="w-[1.5px] h-3.5 bg-[#EDE0FF]/80" />
                  <div
                    className="relative px-2.5 py-1 rounded-md shadow-md border border-[#1A161D]/20 text-[9px] font-extrabold uppercase tracking-wider whitespace-nowrap"
                    style={{
                      background: 'linear-gradient(135deg, #F0C94B 0%, #CEA72C 65%, #b58d16 100%)',
                      color: '#1A161D',
                    }}
                  >
                    {/* Tiny punched hole */}
                    <span className="block mx-auto mb-0.5 w-1.5 h-1.5 rounded-full bg-[#534360] border border-[#1A161D]/30" />
                    RECOMMENDED
                  </div>
                </div>
              </div>
            )}
            <div>
              {/* Mobile Top Row (Title + Pill on Left, Price on Right) */}
              <div className={`flex sm:hidden items-center justify-between gap-2 mb-2.5 ${isRecommended ? 'pr-10' : ''}`}>
                <div className="flex items-center gap-2 min-w-0">
                  <h3 className="text-sm font-bold m-0 truncate" style={{ color: titleColor }}>
                    {plan.name}
                  </h3>
                  {!isRecommended && isPopular && (
                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] font-semibold flex-shrink-0"
                      style={{ backgroundColor: '#CEA72C', color: '#1A161D' }}
                    >
                      Popular
                    </span>
                  )}
                </div>
                <div className="flex items-baseline flex-shrink-0">
                  <span className="text-lg font-bold" style={{ color: priceColor }}>
                    {isCustom ? 'Custom' : `₹${getPrice(plan)}`}
                  </span>
                  {!isCustom && (
                    <span className="text-[11px] ml-0.5" style={{ color: subColor }}>
                      /{billingCycle === 'monthly' ? 'mo' : 'yr'}
                    </span>
                  )}
                </div>
              </div>

              {/* Desktop Header (Title + Pill) */}
              <div className={`hidden sm:flex items-center justify-between gap-2 mb-2 ${isRecommended ? 'pr-8' : ''}`}>
                <h3 className="text-base font-bold m-0" style={{ color: titleColor }}>
                  {plan.name}
                </h3>
                {!isRecommended && isPopular && (
                  <span
                    className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
                    style={{ backgroundColor: '#CEA72C', color: '#1A161D' }}
                  >
                    Popular
                  </span>
                )}
                {isCustom && (
                  <span
                    className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
                    style={{ backgroundColor: 'rgba(237, 211, 250, 0.14)', color: '#EDD3FA' }}
                  >
                    Scale
                  </span>
                )}
              </div>

              {/* Desktop Price */}
              <div className="hidden sm:flex items-baseline mb-3">
                <span className="text-3xl font-bold leading-none" style={{ color: priceColor }}>
                  {isCustom ? 'Custom' : `₹${getPrice(plan)}`}
                </span>
                {!isCustom && (
                  <span className="text-xs font-medium ml-1" style={{ color: subColor }}>
                    /{billingCycle === 'monthly' ? 'Month' : 'Year'}
                  </span>
                )}
              </div>

              {/* Custom Description */}
              {isCustom && (
                <p className="text-xs leading-relaxed mb-3 sm:mb-4" style={{ color: subColor }}>
                  {renderDescription(plan.description)}
                </p>
              )}

              {/* Subtle Divider (Desktop) */}
              <div
                className="hidden sm:block my-4"
                style={{
                  borderTop: '1px solid rgba(255, 255, 255, 0.12)',
                }}
              />

              {/* Features List */}
              <AutoScrollFeatures
                features={plan.features}
                limitations={plan.limitations}
                checkColor={checkColor}
                featureColor={featureColor}
                subColor={subColor}
                isDark
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSelectPlan(plan)}
              className="w-full font-semibold text-xs sm:text-sm py-2.5 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer"
              style={{
                backgroundColor: btnBg,
                color: btnText,
              }}
            >
              Get Started
            </motion.button>
          </div>
        </div>
      </StackedPlanCard>
    );
  };

  const faqs = [
    { question: 'Is there a setup fee?', answer: 'No setup fees. What you see is what you pay, with complete transparency.' },
    { question: 'Do you offer discounts?', answer: 'Yes, we are offering discounts on all plans.' },
    { question: 'Can I get a custom plan?', answer: 'Absolutely! Contact our sales team for custom Enterprise solutions tailored to your specific needs.' },
    { question: 'What payment methods do you accept?', answer: 'We accept all major credit cards, debit cards, and bank transfers for Enterprise plans.' },
    { question: 'Can I add features to my current plan?', answer: 'Yes, we have add-on plans available that you can add anytime to your current plan.' }
  ];

  return (
    <ThemeProvider theme={theme}>
      <div className="min-h-screen flex flex-col overflow-x-hidden" style={{ backgroundColor: '#FAF6F8' }}>
        <style>{`
          @keyframes tf-skeleton-breathe {
            0%, 100% { transform: translateY(0px) scale(1); }
            50% { transform: translateY(-6px) scale(1.015); }
          }
          @media (prefers-reduced-motion: no-preference) {
            .tf-skeleton-card {
              animation: tf-skeleton-breathe 1.8s ease-in-out infinite;
            }
          }
          @keyframes tf-tag-sway {
            0% { transform: rotate(-6deg); }
            30% { transform: rotate(7deg); }
            55% { transform: rotate(-4deg); }
            80% { transform: rotate(5deg); }
            100% { transform: rotate(-6deg); }
          }
          .tf-hanging-tag {
            transform-origin: top center;
          }
          @media (prefers-reduced-motion: no-preference) {
            .tf-hanging-tag {
              animation: tf-tag-sway 4.2s ease-in-out infinite;
            }
          }
          .tf-plan-scroll::-webkit-scrollbar,
          .tf-plan-scroll-dark::-webkit-scrollbar { width: 4px; }
          .tf-plan-scroll::-webkit-scrollbar-button,
          .tf-plan-scroll-dark::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
          .tf-plan-scroll::-webkit-scrollbar-track { background: rgba(83, 67, 96, 0.08); border-radius: 9999px; }
          .tf-plan-scroll::-webkit-scrollbar-thumb { background: rgba(83, 67, 96, 0.35); border-radius: 9999px; }
          .tf-plan-scroll::-webkit-scrollbar-thumb:hover { background: #534360; }
          .tf-plan-scroll-dark::-webkit-scrollbar-track { background: rgba(255, 255, 255, 0.08); border-radius: 9999px; }
          .tf-plan-scroll-dark::-webkit-scrollbar-thumb { background: rgba(206, 167, 44, 0.55); border-radius: 9999px; }
          .tf-plan-scroll-dark::-webkit-scrollbar-thumb:hover { background: #CEA72C; }
        `}</style>
        <section className="relative overflow-hidden pt-24 pb-6 sm:pt-32 sm:pb-10">
          <div className="container-custom relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-center max-w-4xl mx-auto"
            >
              <div className="sm:hidden text-[11px] font-bold uppercase tracking-widest mb-2" style={{ color: '#534360' }}>
                Our Best Features
              </div>
              <div className="hidden sm:block mb-3">
                <Kicker color="#534360" center>Our Best Features</Kicker>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-[3rem] font-bold mb-3 sm:mb-4" style={{ color: '#1A161D', lineHeight: 1.2 }}>
                Choose Your
                <span className="block mt-1">
                  <span style={{ color: '#534360', borderBottom: '3px solid #CEA72C', paddingBottom: '2px' }}>
                    Simple Pricing
                  </span>{' '}
                  Plan
                </span>
              </h1>

              <p className="text-xs sm:text-sm md:text-base max-w-xl mx-auto mb-2.5 sm:mb-5 leading-relaxed" style={{ color: '#554E5A' }}>
                <span className="sm:hidden">Transparent pricing that scales with your field team, from basic tracking to enterprise analytics.</span>
                <span className="hidden sm:inline">Find the perfect plan for your team. From basic tracking to enterprise-grade analytics, our transparent pricing scales with your business.</span>
              </p>

              {/* Base Price Banner */}
              {loading ? (
                <div className="flex justify-center items-center mb-2 sm:mb-6">
                  <Skeleton
                    variant="rounded"
                    width={240}
                    height={34}
                    sx={{ borderRadius: '9999px', bgcolor: 'rgba(83, 67, 96, 0.12)' }}
                  />
                </div>
              ) : (
                basePriceData && basePriceData.currentPrice && (
                  <div className="flex justify-center items-center mb-2 sm:mb-6">
                    <div
                      className="inline-flex items-center gap-2 px-4 py-1.5 sm:px-5 sm:py-2 rounded-full bg-white shadow-sm"
                      style={{ border: '1px solid rgba(83, 67, 96, 0.15)' }}
                    >
                      <span className="text-xs sm:text-[13px] font-semibold" style={{ color: '#1A161D' }}>
                        <span className="sm:hidden">Starting at ₹{basePriceData.currentPrice} / user</span>
                        <span className="hidden sm:inline">Base price starting at ₹{basePriceData.currentPrice} / user</span>
                      </span>
                      {basePriceData.previousPrice && basePriceData.previousPrice > basePriceData.currentPrice && (
                        <span className="text-xs font-medium line-through" style={{ color: '#7A7280' }}>
                          ₹{basePriceData.previousPrice}
                        </span>
                      )}
                    </div>
                  </div>
                )
              )}

              {/* Monthly / Yearly Toggle - hidden to match mockup but functionality retained */}
              <div className="flex justify-center items-center mb-8" style={{ display: 'none' }}>
                <div className="relative flex items-center p-1.5 bg-white rounded-full border shadow-sm">
                  <button
                    onClick={() => setBillingCycle('monthly')}
                    className="relative w-32 z-10 py-2.5 text-sm font-bold rounded-full transition-colors duration-300"
                    style={{ color: billingCycle !== 'monthly' ? theme.palette.text.secondary : theme.palette.primary.main }}
                  >
                    Monthly
                  </button>
                  <button
                    onClick={() => setBillingCycle('yearly')}
                    className="relative w-32 z-10 py-2.5 text-sm font-bold rounded-full transition-colors duration-300"
                    style={{ color: billingCycle !== 'yearly' ? theme.palette.text.secondary : theme.palette.primary.main }}
                  >
                    Yearly
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="pb-14 sm:pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-center items-stretch gap-4 sm:gap-5">
              {loading ? (
                [0, 1, 2, 3].map((idx) => (
                  <StackedPlanCard
                    key={`skeleton-${idx}`}
                    index={idx}
                    totalPlans={4}
                    isDesktop={isDesktop}
                    scrollY={scrollY}
                  >
                    <PlanCardSkeleton index={idx} isCustom={idx === 3} />
                  </StackedPlanCard>
                ))
              ) : subscriptionPlans.length > 0 ? (
                (() => {
                  const orderedPlans = [
                    ...subscriptionPlans.filter((p) => !p.isCustom),
                    ...subscriptionPlans.filter((p) => p.isCustom),
                  ];
                  return orderedPlans.map((plan, index) =>
                    renderPlanCard(plan, index, orderedPlans.length)
                  );
                })()
              ) : (
                <Paper sx={{ p: 3, textAlign: 'center', borderRadius: 2, border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`, width: '100%' }}>
                  <CreditCardIcon sx={{ fontSize: 32, color: alpha(theme.palette.primary.main, 0.3), mb: 1 }} />
                  <Typography variant="body2" color="text.secondary" gutterBottom sx={{ fontSize: '0.85rem' }}>No subscription plans available</Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem' }}>Please check back later for our pricing plans.</Typography>
                </Paper>
              )}
            </div>
          </div>
        </section>

        <CouponSection theme={theme} />

        <section
          className="pt-6 pb-8 sm:min-h-screen sm:flex sm:items-center sm:justify-center sm:py-12"
          style={{ backgroundColor: '#FAF6F8' }}
        >
          <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-6 sm:mb-10"
            >
              <div className="flex items-center justify-center gap-2.5 mb-2.5 sm:mb-3">
                <span className="hidden sm:block w-5 h-0.5 rounded-full" style={{ backgroundColor: '#534360' }} />
                <span
                  className="text-[11px] sm:text-xs font-bold uppercase tracking-widest"
                  style={{ color: '#534360' }}
                >
                  Frequently Asked Questions
                </span>
                <span className="hidden sm:block w-5 h-0.5 rounded-full" style={{ backgroundColor: '#534360' }} />
              </div>

              <h2
                className="text-2xl sm:text-3xl md:text-[38px] font-bold tracking-tight leading-tight mb-0 sm:mb-4"
                style={{ color: '#1A161D' }}
              >
                We&apos;re Here to Answer <br className="sm:hidden" />
                All Your Questions.
              </h2>

              <p
                className="hidden sm:block mb-0 max-w-xl mx-auto text-sm sm:text-base leading-relaxed"
                style={{ color: '#554E5A' }}
              >
                Got questions about our pricing, features, or setup? We&apos;re here to help you make the best decision for your field operations.
              </p>
            </motion.div>

            <div className="space-y-3 sm:space-y-3.5 max-w-4xl mx-auto">
              {faqs.map((faq, index) => {
                const isExpanded = expandedFaq === index;
                return (
                  <Accordion
                    key={index}
                    expanded={isExpanded}
                    onChange={handleFaqChange(index)}
                    elevation={0}
                    disableGutters
                    sx={{
                      borderRadius: '16px !important',
                      backgroundColor: '#FFFFFF',
                      border: isExpanded ? '1px solid #534360' : '1px solid #E8DFE4',
                      overflow: 'hidden',
                      transition: 'all 0.25s ease',
                      '&:before': { display: 'none' },
                      boxShadow: '0 2px 10px rgba(26, 22, 29, 0.03)',
                    }}
                  >
                    <AccordionSummary
                      expandIcon={
                        isExpanded ? (
                          <RemoveIcon sx={{ color: '#FFFFFF', fontSize: 20 }} />
                        ) : (
                          <AddIcon sx={{ color: '#1A161D', fontSize: 20 }} />
                        )
                      }
                      sx={{
                        px: { xs: 2.5, sm: 3.5 },
                        py: { xs: 1.35, sm: 1.65 },
                        backgroundColor: isExpanded ? '#534360' : '#FFFFFF',
                        transition: 'background-color 0.25s ease',
                        '& .MuiAccordionSummary-content': { margin: '0 !important' },
                      }}
                    >
                      <Typography
                        sx={{
                          fontWeight: 500,
                          color: isExpanded ? '#FFFFFF' : '#1A161D',
                          fontSize: { xs: '0.92rem', sm: '1rem' },
                        }}
                      >
                        {faq.question}
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails sx={{ px: { xs: 2.5, sm: 3.5 }, py: 2.5, backgroundColor: '#FFFFFF' }}>
                      <Typography sx={{ color: '#554E5A', fontSize: { xs: '0.88rem', sm: '0.95rem' }, lineHeight: 1.7 }}>
                        {faq.answer}
                      </Typography>
                    </AccordionDetails>
                  </Accordion>
                );
              })}
            </div>
          </div>
        </section>

        {/* Custom Plan Edit Modal */}
        <Dialog
          open={customPlanModalOpen}
          onClose={() => setCustomPlanModalOpen(false)}
          maxWidth="xs"
          fullWidth
          PaperProps={{ sx: { borderRadius: 4, overflow: 'hidden', bgcolor: '#FFFFFF' } }}
        >
          <DialogTitle
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              py: 2.25,
              px: 3,
              bgcolor: '#534360',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.75 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2.5,
                  bgcolor: '#CEA72C',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <BuildIcon sx={{ color: '#1A161D', fontSize: 20 }} />
              </Box>
              <Box>
                <Typography variant="h6" fontWeight={700} sx={{ color: '#FFFFFF', fontSize: '1.1rem', lineHeight: 1.25 }}>
                  Edit Custom Plan
                </Typography>
                <Typography variant="body2" sx={{ color: '#EDD3FA', fontSize: '0.8rem', mt: 0.25 }}>
                  Configure your team size and subscription duration
                </Typography>
              </Box>
            </Box>
            <IconButton
              onClick={() => setCustomPlanModalOpen(false)}
              size="small"
              sx={{
                bgcolor: 'rgba(255, 255, 255, 0.14)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.24)' },
              }}
            >
              <CloseIcon fontSize="small" sx={{ color: '#FFFFFF' }} />
            </IconButton>
          </DialogTitle>

          <DialogContent sx={{ pt: 2.5, pb: 1.5, px: 3 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.75, mt: 0.5 }}>
              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5 }}>
                <Box>
                  <Typography variant="body2" fontWeight={700} color="#1A161D" mb={0.75} sx={{ fontSize: '0.8rem' }}>
                    User Count <span style={{ color: '#ef4444' }}>*</span>
                  </Typography>
                  <TextField
                    fullWidth
                    name="userLimit"
                    type="number"
                    value={customPlanData.userLimit}
                    onChange={handleCustomPlanChange}
                    size="small"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <GroupIcon sx={{ color: '#534360' }} fontSize="small" />
                        </InputAdornment>
                      ),
                      inputProps: { min: 1 },
                      sx: {
                        borderRadius: 2.5,
                        bgcolor: '#FAF7F9',
                        '& fieldset': { borderColor: 'rgba(83, 67, 96, 0.18)' },
                        '&:hover fieldset': { borderColor: '#534360' },
                      },
                    }}
                  />
                </Box>

                <Box>
                  <Typography variant="body2" fontWeight={700} color="#1A161D" mb={0.75} sx={{ fontSize: '0.8rem' }}>
                    Duration <span style={{ color: '#ef4444' }}>*</span>
                  </Typography>
                  <TextField
                    fullWidth
                    name="duration"
                    type="number"
                    value={customPlanData.duration}
                    onChange={handleCustomPlanChange}
                    size="small"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <CalendarTodayIcon sx={{ color: '#534360' }} fontSize="small" />
                        </InputAdornment>
                      ),
                      inputProps: { min: 1 },
                      sx: {
                        borderRadius: 2.5,
                        bgcolor: '#FAF7F9',
                        '& fieldset': { borderColor: 'rgba(83, 67, 96, 0.18)' },
                        '&:hover fieldset': { borderColor: '#534360' },
                      },
                    }}
                  />
                </Box>
              </Box>

              <Box>
                <Typography variant="body2" fontWeight={700} color="#1A161D" mb={0.75} sx={{ fontSize: '0.8rem' }}>
                  Duration Unit
                </Typography>
                <TextField
                  select
                  fullWidth
                  name="durationUnit"
                  value={customPlanData.durationUnit}
                  onChange={handleCustomPlanChange}
                  size="small"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <CalendarTodayIcon sx={{ color: '#534360' }} fontSize="small" />
                      </InputAdornment>
                    ),
                    sx: {
                      borderRadius: 2.5,
                      bgcolor: '#FAF7F9',
                      '& fieldset': { borderColor: 'rgba(83, 67, 96, 0.18)' },
                      '&:hover fieldset': { borderColor: '#534360' },
                    },
                  }}
                >
                  <MenuItem value="months">months</MenuItem>
                  <MenuItem value="years">years</MenuItem>
                </TextField>
              </Box>

              {customPlanData.userLimit && customPlanData.duration && (
                <Box sx={{ mt: 0.5, p: 2.5, bgcolor: '#282628', borderRadius: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                    <Typography variant="body2" fontWeight={600} sx={{ color: '#FFFFFF' }}>
                      Estimated Price:
                    </Typography>
                    <Box
                      sx={{
                        px: 1.5,
                        py: 0.4,
                        borderRadius: '9999px',
                        bgcolor: '#CEA72C',
                        color: '#1A161D',
                        fontWeight: 700,
                        fontSize: '0.65rem',
                        letterSpacing: '0.04em',
                      }}
                    >
                      DYNAMIC PRICING
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'baseline', mb: 0.75 }}>
                    <Typography variant="h4" fontWeight={800} sx={{ color: '#CEA72C', mr: 1, letterSpacing: '-0.02em' }}>
                      ₹{calculateCustomPlanPrice()}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#EDD3FA', fontWeight: 500 }}>
                      /{customPlanData.duration} {customPlanData.durationUnit}
                    </Typography>
                  </Box>

                  <Typography variant="caption" sx={{ display: 'block', color: '#EDD3FA', opacity: 0.9, mb: 2, fontSize: '0.75rem' }}>
                    Based on {customPlanData.userLimit} users × ₹{basePriceData?.currentPrice || 0} (base price) × {customPlanData.duration} {customPlanData.durationUnit}
                  </Typography>

                  <Box sx={{ borderTop: '1px solid rgba(255, 255, 255, 0.12)', pt: 1.75, display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                      <FaCheckCircle size={13} style={{ color: '#CEA72C', flexShrink: 0 }} />
                      <Typography variant="body2" sx={{ color: '#FFFFFF', fontSize: '0.8rem' }}>Flexible user limits</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                      <FaCheckCircle size={13} style={{ color: '#CEA72C', flexShrink: 0 }} />
                      <Typography variant="body2" sx={{ color: '#FFFFFF', fontSize: '0.8rem' }}>Custom duration settings</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                      <FaCheckCircle size={13} style={{ color: '#CEA72C', flexShrink: 0 }} />
                      <Typography variant="body2" sx={{ color: '#FFFFFF', fontSize: '0.8rem' }}>Personalized support</Typography>
                    </Box>
                  </Box>
                </Box>
              )}
            </Box>
          </DialogContent>

          <DialogActions sx={{ px: 3, pb: 3, pt: 1, gap: 1.5 }}>
            <Button
              onClick={() => setCustomPlanModalOpen(false)}
              variant="outlined"
              sx={{
                borderRadius: '9999px',
                flex: 1,
                py: 1.15,
                fontWeight: 600,
                fontSize: '0.875rem',
                textTransform: 'none',
                borderColor: 'rgba(83, 67, 96, 0.25)',
                color: '#1A161D',
                '&:hover': { borderColor: '#534360', bgcolor: '#FAF7F9' },
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleCustomPlanSubmit}
              variant="contained"
              sx={{
                flex: 1,
                py: 1.15,
                fontSize: '0.875rem',
                borderRadius: '9999px',
                bgcolor: '#534360',
                color: '#FFFFFF',
                fontWeight: 600,
                textTransform: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                boxShadow: '0 8px 16px -4px rgba(83, 67, 96, 0.4)',
                '&:hover': { bgcolor: '#453651' },
              }}
            >
              <span>Get Started</span>
              <FiArrowRight size={15} />
            </Button>
          </DialogActions>
        </Dialog>

        <ScrollToTopButton />
      </div>
    </ThemeProvider>
  );
};

export default Pricing;