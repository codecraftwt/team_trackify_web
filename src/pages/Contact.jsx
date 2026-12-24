import { useState, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTheme, ThemeProvider, createTheme } from '@mui/material';
import { useDispatch } from 'react-redux';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ScrollToTopButton from '../components/common/ScrollToTopButton';
import {
  TextField,
  CircularProgress,
  Box,
  Typography,
} from '@mui/material';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import HeadsetMicOutlinedIcon from '@mui/icons-material/HeadsetMicOutlined';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import { createContact } from '../redux/slices/contactSlice';

const Contact = () => {
  const baseTheme = useTheme();
  const theme = useMemo(
    () =>
      createTheme(baseTheme, {
        palette: {
          primary: {
            main: '#534360',
            light: '#6d587d',
            dark: '#3f3349',
            contrastText: '#ffffff',
          },
        },
      }),
    [baseTheme]
  );

  const dispatch = useDispatch();
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = useForm({ mode: 'onChange' });

  const onSubmit = async (data) => {
    setIsSending(true);
    try {
      const contactData = {
        name: `${data.firstName} ${data.lastName}`,
        email: data.email,
        phone: data.phone,
        message: data.message,
      };
      const result = await dispatch(createContact(contactData)).unwrap();
      console.log('Contact form submitted:', result);
      setIsSending(false);
      setSubmitted(true);
      reset();
      setTimeout(() => setSubmitted(false), 5500);
    } catch (error) {
      console.error('Error submitting contact form:', error);
      setIsSending(false);
    }
  };

  const fieldSx = {
    '& .MuiInputBase-input': {
      fontSize: { xs: '0.84rem', sm: '0.875rem' },
      fontWeight: 400,
      color: '#1A161D',
      padding: { xs: '9px 12px', sm: '10px 14px' },
      '&::placeholder': {
        color: '#9C94A3',
        opacity: 1,
      },
    },
    '& .MuiOutlinedInput-root': {
      borderRadius: '12px',
      bgcolor: '#FAF8FA',
      transition: 'all 0.2s ease',
      '& fieldset': { borderColor: '#E8DFE4', borderWidth: '1px' },
      '&:hover fieldset': { borderColor: '#C9BACB' },
      '&.Mui-focused fieldset': { borderColor: '#534360', borderWidth: '1.5px' },
    },
    '& .MuiInputBase-multiline': {
      padding: 0,
    },
    '& .MuiInputBase-inputMultiline': {
      padding: { xs: '9px 12px', sm: '10px 14px' },
    },
    '& .MuiFormHelperText-root': {
      marginLeft: '4px',
      fontSize: '0.72rem',
    },
  };

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          bgcolor: '#FAF6F8',
          overflowX: 'hidden',
        }}
      >
        <Header />

        <main className="flex-grow pt-20 pb-8 sm:pt-28 sm:pb-14 lg:min-h-[calc(100vh-80px)] lg:flex lg:items-center">
          <div className="w-full max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-y-5 gap-x-6 lg:gap-y-3 lg:gap-x-10 items-start">
              {/* ── Contact Intro (Mobile: Top, Desktop: Right Top) ── */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="order-1 lg:order-none lg:col-span-6 lg:col-start-7 lg:row-start-1"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="hidden sm:inline-block w-5 h-0.5 rounded-full" style={{ backgroundColor: '#534360' }} />
                  <span
                    className="text-[11px] sm:text-xs font-bold uppercase tracking-widest"
                    style={{ color: '#534360' }}
                  >
                    Contact Us
                  </span>
                </div>

                <h1
                  className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-2.5 sm:mb-3"
                  style={{ color: '#1A161D' }}
                >
                  Get In Touch{' '}
                  <span style={{ color: '#534360' }}>With Us</span>
                </h1>

                <p className="mb-0 text-xs sm:text-sm leading-relaxed" style={{ color: '#554E5A' }}>
                  Whether you have questions about our software, need assistance with integration, or want to discuss custom pricing, our team is ready to help. Reach out to us and we&apos;ll get back to you promptly.
                </p>
              </motion.div>

              {/* ── Form Card (Mobile: Middle, Desktop: Left Column) ── */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="order-2 lg:order-none lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:row-span-2"
              >
                <div
                  className="bg-white rounded-3xl overflow-hidden shadow-xl"
                  style={{ border: '1px solid #E8DFE4' }}
                >
                  {/* Purple Header Banner */}
                  <div
                    className="px-4 py-3.5 sm:px-7 sm:py-5 flex items-center gap-3 sm:gap-3.5"
                    style={{ backgroundColor: '#534360' }}
                  >
                    <div
                      className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: '#CEA72C', color: '#1A161D' }}
                    >
                      <HeadsetMicOutlinedIcon sx={{ fontSize: 20 }} />
                    </div>
                    <div>
                      <h2 className="text-white font-bold text-base sm:text-xl leading-tight mb-0.5">
                        Need Any Help?
                      </h2>
                      <p className="mb-0 text-[11px] sm:text-xs font-medium" style={{ color: '#EDD3FA' }}>
                        Demo • Pricing • Integration • Support
                      </p>
                    </div>
                  </div>

                  {/* Form Content */}
                  <div className="p-4 sm:px-7 sm:py-6">
                    <AnimatePresence mode="wait">
                      {submitted ? (
                        <motion.div
                          key="success"
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.45 }}
                          className="py-10 px-3 text-center"
                        >
                          <CheckCircleIcon sx={{ fontSize: 56, color: '#10b981', mb: 2 }} />
                          <Typography variant="h5" fontWeight="700" sx={{ mb: 1.5, color: '#1A161D' }}>
                            Thank You for Contacting Us!
                          </Typography>
                          <Typography variant="body2" sx={{ color: '#554E5A', mb: 1.5, lineHeight: 1.6 }}>
                            Your message has been sent successfully. We appreciate your interest and will get back to you as soon as possible.
                          </Typography>
                          <Typography variant="body2" sx={{ color: '#554E5A', lineHeight: 1.6 }}>
                            If you have any further questions, please feel free to contact us.
                          </Typography>
                        </motion.div>
                      ) : (
                        <motion.form key="form" onSubmit={handleSubmit(onSubmit)}>
                          <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
                            <div className="col-span-1">
                              <label className="block text-xs font-bold mb-1.5" style={{ color: '#1A161D' }}>
                                First Name
                              </label>
                              <TextField
                                fullWidth
                                variant="outlined"
                                placeholder="Aarav"
                                {...register('firstName', {
                                  required: 'First name is required',
                                  pattern: {
                                    value: /^[A-Za-z\s]+$/,
                                    message: 'Only alphabets are allowed',
                                  },
                                })}
                                onInput={(e) => {
                                  e.target.value = e.target.value.replace(/[^A-Za-z\s]/g, '');
                                }}
                                error={!!errors.firstName}
                                helperText={errors.firstName?.message}
                                sx={fieldSx}
                              />
                            </div>

                            <div className="col-span-1">
                              <label className="block text-xs font-bold mb-1.5" style={{ color: '#1A161D' }}>
                                Last Name
                              </label>
                              <TextField
                                fullWidth
                                variant="outlined"
                                placeholder="Patel"
                                {...register('lastName', {
                                  required: 'Last name is required',
                                  pattern: {
                                    value: /^[A-Za-z\s]+$/,
                                    message: 'Only alphabets are allowed',
                                  },
                                })}
                                onInput={(e) => {
                                  e.target.value = e.target.value.replace(/[^A-Za-z\s]/g, '');
                                }}
                                error={!!errors.lastName}
                                helperText={errors.lastName?.message}
                                sx={fieldSx}
                              />
                            </div>

                            <div className="col-span-2 sm:col-span-1">
                              <label className="block text-xs font-bold mb-1.5" style={{ color: '#1A161D' }}>
                                Email Address
                              </label>
                              <TextField
                                fullWidth
                                type="email"
                                variant="outlined"
                                placeholder="aarav@apexfield.in"
                                {...register('email', {
                                  required: 'Email is required',
                                  pattern: {
                                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                    message: 'Invalid email address',
                                  },
                                })}
                                error={!!errors.email}
                                helperText={errors.email?.message}
                                sx={fieldSx}
                              />
                            </div>

                            <div className="col-span-2 sm:col-span-1">
                              <label className="block text-xs font-bold mb-1.5" style={{ color: '#1A161D' }}>
                                Phone
                              </label>
                              <TextField
                                fullWidth
                                variant="outlined"
                                placeholder="+91 98230 11223"
                                {...register('phone', {
                                  required: 'Phone number is required',
                                  pattern: {
                                    value: /^[0-9]{10}$/,
                                    message: 'Phone must be exactly 10 digits',
                                  },
                                })}
                                onInput={(e) => {
                                  e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
                                }}
                                error={!!errors.phone}
                                helperText={errors.phone?.message}
                                sx={fieldSx}
                              />
                            </div>

                            <div className="col-span-2">
                              <label className="block text-xs font-bold mb-1.5" style={{ color: '#1A161D' }}>
                                Your Message
                              </label>
                              <TextField
                                fullWidth
                                multiline
                                rows={3}
                                variant="outlined"
                                placeholder="Tell us about your requirements..."
                                {...register('message', { required: 'Message is required' })}
                                error={!!errors.message}
                                helperText={errors.message?.message}
                                sx={fieldSx}
                              />
                            </div>

                            <div className="col-span-2 pt-1">
                              <motion.button
                                type="submit"
                                disabled={isSending || !isValid}
                                whileHover={!(isSending || !isValid) ? { scale: 1.01, y: -1 } : {}}
                                whileTap={!(isSending || !isValid) ? { scale: 0.99 } : {}}
                                className="w-full text-white font-bold text-sm py-2.5 sm:py-3 rounded-full flex items-center justify-center gap-2 transition-all duration-200 shadow-md"
                                style={{
                                  width: '100%',
                                  backgroundColor: isSending || !isValid ? 'rgba(83, 67, 96, 0.7)' : '#534360',
                                  cursor: isSending || !isValid ? 'not-allowed' : 'pointer',
                                }}
                              >
                                {isSending ? (
                                  <CircularProgress size={20} sx={{ color: 'white' }} />
                                ) : (
                                  <>
                                    <span>Send Message</span>
                                    <SendOutlinedIcon sx={{ fontSize: 15 }} />
                                  </>
                                )}
                              </motion.button>
                            </div>
                          </div>

                          <p className="hidden sm:block mb-0 text-center text-xs mt-3.5" style={{ color: '#554E5A' }}>
                            Read our{' '}
                            <Link
                              to="/privacy-policy"
                              className="font-semibold underline"
                              style={{ color: '#534360' }}
                            >
                              Privacy Policy
                            </Link>{' '}
                            for details.
                          </p>
                        </motion.form>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>

              {/* ── Contact Info Cards (Mobile: Bottom, Desktop: Right Bottom) ── */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.15 }}
                className="order-3 lg:order-none lg:col-span-6 lg:col-start-7 lg:row-start-2 space-y-2.5 sm:space-y-3"
              >
                {/* Email Card */}
                <a
                  href="mailto:sales@teamtrackify.com"
                  className="bg-white rounded-2xl p-3.5 sm:p-4 flex items-center gap-3 sm:gap-3.5 shadow-sm transition-shadow hover:shadow-md no-underline"
                  style={{ border: '1px solid #E8DFE4' }}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                    style={{ backgroundColor: '#534360', color: '#FFFFFF' }}
                  >
                    <EmailOutlinedIcon sx={{ fontSize: 18 }} />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium mb-0.5" style={{ color: '#554E5A' }}>
                      Email Now:
                    </div>
                    <div className="text-sm font-semibold" style={{ color: '#534360' }}>
                      sales@teamtrackify.com
                    </div>
                  </div>
                </a>

                {/* Phone Card */}
                <a
                  href="tel:+918530111646"
                  className="bg-white rounded-2xl p-3.5 sm:p-4 flex items-center gap-3 sm:gap-3.5 shadow-sm transition-shadow hover:shadow-md no-underline"
                  style={{ border: '1px solid #E8DFE4' }}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                    style={{ backgroundColor: '#CEA72C', color: '#1A161D' }}
                  >
                    <PhoneOutlinedIcon sx={{ fontSize: 18 }} />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium mb-0.5" style={{ color: '#554E5A' }}>
                      Call Us Now:
                    </div>
                    <div className="text-sm font-bold" style={{ color: '#1A161D' }}>
                      +91 8530111646
                    </div>
                  </div>
                </a>

                {/* Office Address Card */}
                <div
                  className="bg-white rounded-2xl p-3.5 sm:p-4 flex items-center gap-3 sm:gap-3.5 shadow-sm"
                  style={{ border: '1px solid #E8DFE4' }}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                    style={{ backgroundColor: '#F3EDF5', color: '#534360' }}
                  >
                    <LocationOnOutlinedIcon sx={{ fontSize: 19 }} />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium mb-0.5" style={{ color: '#554E5A' }}>
                      Office Address:
                    </div>
                    <div className="text-xs sm:text-sm leading-snug font-medium" style={{ color: '#1A161D' }}>
                      Rukmini Nagar, Front Of Datta Mandir, 2103/47 E, Shahupuri, Kolhapur, Maharashtra 416005
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </main>

        <Footer />
        <ScrollToTopButton />
      </Box>
    </ThemeProvider>
  );
};

export default Contact;
