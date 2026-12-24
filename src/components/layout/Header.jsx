import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme, alpha } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
// import logoImage from '../../assets/Team-Trackify-logo.png';
// import logoImage from '../../assets/logo31.png';
import logoImage from '../../assets/logo31.png'; 

const Header = ({ onMenuClick }) => {
  const theme = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check for token in localStorage
  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('token');
      setIsAuthenticated(!!token);
    };

    checkAuth();

    // Optional: Listen for storage changes (if token changes in another tab)
    window.addEventListener('storage', checkAuth);
    
    return () => window.removeEventListener('storage', checkAuth);
  }, []);

  // Add subtle shadow & bg opacity change on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/pricing', label: 'Pricing' },
    { path: '/contact', label: 'Contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled
          ? alpha('#544261', 0.95)
          : '#544261',
        backdropFilter: scrolled ? 'blur(8px)' : 'none',
        borderBottom: 'none',
        boxShadow: scrolled ? `0 4px 6px ${alpha(theme.palette.common.black, 0.15)}` : 'none',
      }}
    >
      <nav className="container-custom mx-auto px-4 md:px-6 lg:px-8 py-1 md:py-1.5">
        <div className="flex items-center justify-between h-12 md:h-14 relative">
          {/* Logo */}
          <motion.div
            className="flex-shrink-0 md:flex-1"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Link to="/" className="flex items-center gap-2 md:gap-2.5">
              <motion.img
                src={logoImage}
                alt="Team Trackify Logo"
                className="h-7 sm:h-8 md:h-9 w-auto max-w-[100px] md:max-w-[120px] object-contain"
                style={{ borderRadius: '4px' }}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              />
              <motion.span
                className="text-sm sm:text-base md:text-lg font-bold whitespace-nowrap"
                style={{ color: '#FFFFFF' }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.2 }}
              >
                Team Trackify
              </motion.span>
            </Link>
          </motion.div>

          {/* Desktop Navigation - Centered */}
          <div className="hidden md:flex items-center justify-center gap-4 lg:gap-6 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="relative px-3 py-2 text-sm font-semibold uppercase tracking-wider transition-all duration-200"
                style={{
                  color: isActive(item.path)
                    ? '#CEA72C'
                    : '#EDD3FA',
                }}
                onMouseEnter={(e) => {
                  if (!isActive(item.path)) {
                    e.currentTarget.style.color = '#CEA72C';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive(item.path)) {
                    e.currentTarget.style.color = '#EDD3FA';
                  }
                }}
              >
                {item.label}
                {isActive(item.path) && (
                  <motion.span
                    layoutId="active-underline"
                    className="absolute -bottom-1 left-3 right-3 h-0.5 rounded-full"
                    style={{
                      background: '#CEA72C',
                    }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Right Side - CTA & Mobile Toggle */}
          <div className="flex-1 flex justify-end items-center gap-2 sm:gap-3 md:gap-6 lg:gap-8">
            <button
              onClick={() => navigate('/login')}
              className="hidden md:block text-sm font-semibold transition-colors duration-200 cursor-pointer"
              style={{ color: '#EDD3FA' }}
              onMouseEnter={(e) => { e.currentTarget.style.color = '#CEA72C'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = '#EDD3FA'; }}
            >
              {isAuthenticated ? 'DashBoard' : 'Sign In'}
            </button>

            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/contact')}
              className="hidden md:block px-4 py-2 rounded-full font-semibold text-[13px] whitespace-nowrap transition-shadow duration-300 cursor-pointer"
              style={{
                backgroundColor: '#CEA72C',
                color: '#1A161D',
                boxShadow: '0 10px 25px -8px rgba(206, 167, 44, 0.45)',
              }}
            >
              Book a Live Demo
            </motion.button>

            <button
              onClick={() => navigate('/contact')}
              className="md:hidden px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full font-semibold text-[11px] sm:text-xs leading-tight whitespace-nowrap flex-shrink-0 transition-transform active:scale-95 cursor-pointer"
              style={{
                backgroundColor: '#CEA72C',
                color: '#1A161D',
              }}
            >
              Book Demo
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => {
                setMobileMenuOpen(!mobileMenuOpen);
                onMenuClick?.();
              }}
              className="md:hidden p-2 -mr-2 transition-colors"
              style={{ color: '#FFFFFF' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#CEA72C'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#FFFFFF'}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              <motion.div
                animate={{ rotate: mobileMenuOpen ? 90 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {mobileMenuOpen ? (
                  <CloseIcon sx={{ fontSize: 24 }} />
                ) : (
                  <MenuIcon sx={{ fontSize: 24 }} />
                )}
              </motion.div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="md:hidden overflow-hidden"
            style={{
              backgroundColor: '#544261',
              borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
              boxShadow: `0 10px 15px -3px ${alpha(theme.palette.common.black, 0.2)}`,
            }}
          >
            <div className="container-custom px-4 py-4 flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-all"
                  style={{
                    backgroundColor: isActive(item.path)
                      ? 'rgba(206, 167, 44, 0.15)'
                      : 'transparent',
                    color: isActive(item.path)
                      ? '#CEA72C'
                      : '#EDD3FA',
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive(item.path)) {
                      e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive(item.path)) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  {item.label}
                </Link>
              ))}

              {/* Mobile button */}
              <button
                onClick={() => {
                  navigate('/login');
                  setMobileMenuOpen(false);
                }}
                className="mt-3 px-5 py-2.5 rounded-lg font-semibold text-sm text-center border border-white/20 transition-colors"
                style={{ color: '#EDD3FA' }}
              >
                {isAuthenticated ? 'DashBoard' : 'Sign In'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;