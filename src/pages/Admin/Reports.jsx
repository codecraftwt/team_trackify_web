import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Paper,
  IconButton,
  Button,
  TextField,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  LinearProgress,
  alpha,
  useTheme,
  Avatar,
  Tooltip,
  Chip,
  useMediaQuery,
  Card,
  CardContent,
  Grid,
  Skeleton,
  Menu,
  CircularProgress,
  Divider,
} from "@mui/material";
import {
  Search as SearchIcon,
  Download as DownloadIcon,
  Assessment as ReportIcon,
  Event as EventIcon,
  CheckCircle as CheckInIcon,
  Cancel as CheckOutIcon,
  Speed as DistanceIcon,
  Person as PersonIcon,
  CalendarToday as CalendarIcon,
  ArrowUpward as ArrowUpwardIcon,
  ArrowDownward as ArrowDownwardIcon,
  Close as CloseIcon,
  Clear as ClearIcon,
  Timeline as TimelineIcon,
  Visibility as ViewIcon,
  BarChart as BarChartIcon,
  FormatListBulleted as ListIcon,
} from "@mui/icons-material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { getUserReportsByAdminId, getUserReportsSummaryByAdminId } from "../../redux/slices/reportSlice";
import { formatDateTimeDDMMYYYY, formatDateDDMMYYYY, formatDateLocal } from "../../utils/dateFormat";
import { useDebounce } from "../../Hooks/useDebounce";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { toast } from "react-toastify";

const SummaryCards = ({ summary, loading }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

  // Helper to calculate hours/minutes from seconds fallback
  const formatSecondsToText = (seconds) => {
    if (!seconds) return "0 seconds";
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    const parts = [];
    if (hours > 0) parts.push(`${hours} hour${hours > 1 ? 's' : ''}`);
    if (minutes > 0) parts.push(`${minutes} minute${minutes > 1 ? 's' : ''}`);
    if (secs > 0 || parts.length === 0) parts.push(`${secs} second${secs > 1 ? 's' : ''}`);
    return parts.join(' ');
  };

  const cards = [
    {
      title: "Total Distance",
      value: summary?.totalDistance || 0,
      unit: "km",
      icon: <DistanceIcon sx={{ fontSize: isMobile ? 18 : 24 }} />,
      color: theme.palette.primary.main,
      bgColor: alpha(theme.palette.primary.main, 0.1),
    },
    {
      title: "Total Sessions",
      value: summary?.totalSessions || 0,
      unit: "",
      icon: <TimelineIcon sx={{ fontSize: isMobile ? 18 : 24 }} />,
      color: theme.palette.success.main,
      bgColor: alpha(theme.palette.success.main, 0.1),
    },
    {
      title: "Total Duration",
      value: summary?.totalDurationFormatted ||
        (summary?.totalDuration ? formatSecondsToText(summary.totalDuration) : "0 seconds"),
      unit: "",
      icon: <EventIcon sx={{ fontSize: isMobile ? 18 : 24 }} />,
      color: theme.palette.warning.main,
      bgColor: alpha(theme.palette.warning.main, 0.1),
    },
  ];



  // Helper function to format duration text
  const formatDurationText = (durationText) => {
    if (!durationText) return "0 min";

    let formatted = durationText
      .replace(/hours?/g, 'hr')
      .replace(/minutes?/g, 'min')
      .replace(/\s*\d+\s*seconds?/g, '')
      .trim();

    formatted = formatted || "0 min";
    const parts = formatted.split(' ');

    return (
      <Box component="span" sx={{ display: 'inline-flex', alignItems: 'baseline', flexWrap: 'wrap' }}>
        {parts.map((part, index) => {
          const isNumber = !isNaN(part);
          return (
            <Typography
              key={index}
              component="span"
              sx={{
                fontSize: isNumber ? 'inherit' : '0.65em',
                fontWeight: isNumber ? 'inherit' : 600,
                opacity: isNumber ? 1 : 0.8,
                letterSpacing: isNumber ? 'normal' : '0.5px',
                textTransform: 'uppercase',
                ml: index === 0 ? 0 : (isNumber ? 1.5 : 0.4),
              }}
            >
              {part}
            </Typography>
          );
        })}
      </Box>
    );
  };

  return (
    <Grid
      container
      spacing={isMobile ? 1.5 : 2}
      sx={{
        mb: isMobile ? 2 : 3,
        px: { xs: 0, sm: 0 }
      }}
    >
      {cards.map((card, index) => (
        <Grid item xs={12} sm={6} md={4} key={index}>
          <Paper
            elevation={0}
            sx={{
              p: isMobile ? 1.5 : 2,
              borderRadius: isMobile ? 2 : 3,
              border: "1px solid",
              borderColor: alpha(card.color, 0.2),
              bgcolor: "background.paper",
              transition: "all 0.3s ease",
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              "&:hover": {
                borderColor: card.color,
                boxShadow: "none"
              },
            }}
          >
            <Box sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: isMobile ? 0.75 : 1
            }}>
              <Typography
                variant="caption"
                sx={{
                  color: "text.secondary",
                  fontWeight: 500,
                  fontSize: isMobile ? "0.6rem" : "0.7rem",
                  letterSpacing: '0.3px',
                  textTransform: 'uppercase'
                }}
              >
                {card.title}
              </Typography>
              <Box sx={{
                bgcolor: card.bgColor,
                borderRadius: isMobile ? 1.5 : 2,
                p: isMobile ? 0.4 : 0.5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {card.icon}
              </Box>
            </Box>

            {loading ? (
              <Skeleton
                variant="text"
                width="80%"
                height={isMobile ? 28 : 32}
                sx={{
                  bgcolor: alpha(card.color, 0.1),
                  borderRadius: 1
                }}
              />
            ) : (
              <Typography
                variant="h5"
                fontWeight="bold"
                sx={{
                  color: card.color,
                  fontSize: {
                    xs: "1.1rem",
                    sm: "1.25rem",
                    md: "1.5rem",
                    lg: "1.75rem"
                  },
                  lineHeight: 1.2,
                  wordBreak: 'break-word',
                  overflowWrap: 'break-word',
                  maxWidth: '100%',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'baseline',
                  gap: 0.5
                }}
              >
                <span>
                  {card.title === "Total Duration"
                    ? formatDurationText(card.value)
                    : typeof card.value === "number"
                      ? card.value.toFixed(2)
                      : card.value
                  }
                </span>
                {card.unit && (
                  <Typography
                    component="span"
                    sx={{
                      fontSize: {
                        xs: "0.65rem",
                        sm: "0.75rem",
                        md: "0.85rem"
                      },
                      fontWeight: 'normal',
                      color: alpha(card.color, 0.7),
                      ml: 0.25
                    }}
                  >
                    {card.unit}
                  </Typography>
                )}
              </Typography>
            )}
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
};
// Search and Filter Skeleton
const SearchFilterSkeleton = ({ isMobile }) => {
  const theme = useTheme();
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 1.5, sm: 1.5 },
        mb: { xs: 2, sm: 2.5 },
        borderRadius: { xs: 2, sm: 2.5 },
        border: '1px solid',
        borderColor: alpha(theme.palette.primary.main, 0.1),
      }}
    >
      <Grid container spacing={1.5} alignItems="center">
        <Grid item xs={12} md={6}>
          <Skeleton
            variant="rounded"
            height={isMobile ? 38 : 48}
            sx={{ borderRadius: { xs: 2, sm: 2.5 }, bgcolor: alpha(theme.palette.primary.main, 0.1) }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <Box sx={{
            display: 'flex',
            gap: 1,
            justifyContent: { xs: 'flex-start', md: 'flex-end' },
            flexWrap: 'wrap'
          }}>
            <Skeleton variant="rounded" width={isMobile ? 90 : 100} height={isMobile ? 34 : 38} sx={{ borderRadius: 1.5, bgcolor: alpha(theme.palette.primary.main, 0.1) }} />
            <Skeleton variant="rounded" width={isMobile ? 90 : 100} height={isMobile ? 34 : 38} sx={{ borderRadius: 1.5, bgcolor: alpha(theme.palette.primary.main, 0.1) }} />
            <Skeleton variant="rounded" width={isMobile ? 90 : 100} height={isMobile ? 34 : 38} sx={{ borderRadius: 1.5, bgcolor: alpha(theme.palette.primary.main, 0.1) }} />
          </Box>
        </Grid>
      </Grid>
    </Paper>
  );
};

// Table Row Skeleton
const TableRowSkeleton = () => {
  const theme = useTheme();
  return (
    <TableRow>
      <TableCell sx={{ py: 0.8 }}>
        <Skeleton variant="text" width={25} height={18} sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1) }} />
      </TableCell>
      <TableCell sx={{ py: 0.8 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Skeleton variant="circular" width={28} height={28} sx={{ bgcolor: alpha(theme.palette.primary.main, 0.2) }} />
          <Skeleton variant="text" width={90} height={18} sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1) }} />
        </Box>
      </TableCell>
      <TableCell sx={{ py: 0.8 }}>
        <Skeleton variant="text" width={130} height={18} sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1) }} />
      </TableCell>
      <TableCell sx={{ py: 0.8 }}>
        <Skeleton variant="rounded" width={100} height={22} sx={{ borderRadius: 2, bgcolor: alpha(theme.palette.primary.main, 0.1) }} />
      </TableCell>
      <TableCell sx={{ py: 0.8 }}>
        <Skeleton variant="rounded" width={100} height={22} sx={{ borderRadius: 2, bgcolor: alpha(theme.palette.primary.main, 0.1) }} />
      </TableCell>
      <TableCell sx={{ py: 0.8 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <Skeleton variant="circular" width={14} height={14} sx={{ bgcolor: alpha(theme.palette.primary.main, 0.2) }} />
          <Skeleton variant="text" width={55} height={18} sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1) }} />
        </Box>
      </TableCell>
      <TableCell sx={{ py: 0.8 }}>
        <Skeleton variant="rounded" width={70} height={30} sx={{ borderRadius: 2, bgcolor: alpha(theme.palette.primary.main, 0.1) }} />
      </TableCell>
    </TableRow>
  );
};

// Mobile Card View Skeleton
const MobileCardSkeleton = () => {
  const theme = useTheme();
  return (
    <Box sx={{ p: { xs: 1.5, sm: 2 } }}>
      {[1, 2, 3].map((item) => (
        <Card
          key={item}
          sx={{
            mb: 1.5,
            borderRadius: 2.5,
            border: "1px solid",
            borderColor: alpha(theme.palette.primary.main, 0.1),
          }}
        >
          <CardContent sx={{ p: { xs: 1.5, sm: 2 } }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1.5 }}>
              <Skeleton variant="rounded" width={45} height={20} sx={{ borderRadius: 2, bgcolor: alpha(theme.palette.primary.main, 0.1) }} />
              <Skeleton variant="rounded" width={70} height={30} sx={{ borderRadius: 2, bgcolor: alpha(theme.palette.primary.main, 0.1) }} />
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1.5 }}>
              <Skeleton variant="circular" width={40} height={40} sx={{ bgcolor: alpha(theme.palette.primary.main, 0.2) }} />
              <Box sx={{ flex: 1 }}>
                <Skeleton variant="text" width="80%" height={20} sx={{ mb: 0.5, bgcolor: alpha(theme.palette.primary.main, 0.1) }} />
                <Skeleton variant="text" width="60%" height={14} sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1) }} />
              </Box>
            </Box>
            <Grid container spacing={1} sx={{ mb: 1.5 }}>
              <Grid item xs={6}>
                <Box sx={{ bgcolor: alpha(theme.palette.primary.main, 0.03), p: 0.8, borderRadius: 1.5 }}>
                  <Skeleton variant="text" width={35} height={10} sx={{ mb: 0.5, bgcolor: alpha(theme.palette.primary.main, 0.1) }} />
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <Skeleton variant="circular" width={12} height={12} sx={{ bgcolor: alpha(theme.palette.primary.main, 0.2) }} />
                    <Skeleton variant="text" width={55} height={14} sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1) }} />
                  </Box>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box sx={{ bgcolor: alpha(theme.palette.primary.main, 0.03), p: 0.8, borderRadius: 1.5 }}>
                  <Skeleton variant="text" width={40} height={10} sx={{ mb: 0.5, bgcolor: alpha(theme.palette.primary.main, 0.1) }} />
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <Skeleton variant="circular" width={12} height={12} sx={{ bgcolor: alpha(theme.palette.primary.main, 0.2) }} />
                    <Skeleton variant="text" width={55} height={14} sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1) }} />
                  </Box>
                </Box>
              </Grid>
            </Grid>
            <Box sx={{
              bgcolor: alpha(theme.palette.primary.main, 0.03),
              p: 0.8,
              borderRadius: 1.5,
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}>
              <Skeleton variant="circular" width={16} height={16} sx={{ bgcolor: alpha(theme.palette.primary.main, 0.2) }} />
              <Skeleton variant="text" width={100} height={18} sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1) }} />
            </Box>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
};

// Header Button Skeleton
const HeaderButtonSkeleton = ({ isMobile }) => {
  const theme = useTheme();
  return (
    <Skeleton
      variant="rounded"
      width={isMobile ? '100%' : 120}
      height={isMobile ? 34 : 36}
      sx={{
        borderRadius: 1.5,
        minWidth: { xs: '100%', sm: 120 },
        bgcolor: alpha(theme.palette.primary.main, 0.2),
      }}
    />
  );
};

// Mobile Card View Component with View Button
const MobileCardView = ({ reports, currentPage, rowsPerPage, onViewDetails, viewMode }) => {
  const theme = useTheme();

  const formatDisplayDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Box sx={{ p: { xs: 1.5, sm: 2 } }}>
      <AnimatePresence>
        {reports.map((report, index) => {
          const globalIndex = currentPage * rowsPerPage + index + 1;

          return (
            <motion.div
              key={report._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card
                sx={{
                  mb: 1.5,
                  borderRadius: 2.5,
                  border: "1px solid",
                  borderColor: alpha(theme.palette.primary.main, 0.1),
                  bgcolor: index % 2 === 0 ? "background.paper" : alpha(theme.palette.primary.main, 0.02),
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: `0 8px 20px ${alpha(theme.palette.primary.main, 0.15)}`,
                    borderColor: theme.palette.primary.main,
                  },
                }}
              >
                <CardContent sx={{ p: { xs: 1.5, sm: 2 } }}>
                  {/* Header with Index and View Button */}
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1.5 }}>
                    <Chip
                      label={`#${globalIndex}`}
                      size="small"
                      sx={{
                        bgcolor: alpha(theme.palette.primary.main, 0.1),
                        color: theme.palette.primary.main,
                        fontWeight: 600,
                        fontSize: '0.6rem',
                        height: 20,
                      }}
                    />
                    <Button
                      size="small"
                      variant="outlined"
                      startIcon={<ViewIcon sx={{ fontSize: 14 }} />}
                      onClick={() => onViewDetails(report)}
                      sx={{
                        fontSize: '0.6rem',
                        py: 0.3,
                        px: 1,
                        minWidth: 'auto',
                        borderColor: alpha(theme.palette.primary.main, 0.5),
                        color: theme.palette.primary.main,
                        '&:hover': {
                          borderColor: theme.palette.primary.main,
                          bgcolor: alpha(theme.palette.primary.main, 0.05),
                        }
                      }}
                    >
                      View
                    </Button>
                  </Box>

                  {/* User Info */}
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1.5 }}>
                    <Avatar
                      src={report.user?.avtar}
                      sx={{
                        width: { xs: 40, sm: 44 },
                        height: { xs: 40, sm: 44 },
                        bgcolor: alpha(theme.palette.primary.main, 0.1),
                        color: theme.palette.primary.main,
                        border: '2px solid',
                        borderColor: alpha(theme.palette.primary.main, 0.2),
                      }}
                    >
                      {report.user?.name?.charAt(0) || <PersonIcon sx={{ fontSize: 16 }} />}
                    </Avatar>
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="body2" fontWeight={600} noWrap sx={{ fontSize: '0.85rem', color: 'text.primary' }}>
                        {report.user?.name || "-"}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" noWrap sx={{ fontSize: '0.65rem' }}>
                        {report.user?.email || "-"}
                      </Typography>
                    </Box>
                  </Box>

                  {/* Check In/Out Times */}
                  <Grid container spacing={1} sx={{ mb: 1.5 }}>
                    <Grid item xs={6}>
                      <Box sx={{ bgcolor: alpha(theme.palette.primary.main, 0.03), p: 1, borderRadius: 1.5 }}>
                        <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.55rem' }}>
                          {viewMode === 'summary' ? 'First In' : 'Check In'}
                        </Typography>
                        {(viewMode === 'summary' ? report.firstIn : report.check_in_time) ? (
                          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                            <CheckInIcon sx={{ color: "#22c55e", fontSize: 14 }} />
                            <Typography variant="body2" noWrap sx={{ fontSize: '0.7rem', color: 'text.primary' }}>
                              {viewMode === 'summary'
                                ? new Date(report.firstIn).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
                                : formatDisplayDate(report.check_in_time)}
                            </Typography>
                          </Box>
                        ) : (
                          <Typography variant="caption" sx={{ fontSize: '0.65rem', color: 'text.secondary' }}>-</Typography>
                        )}
                      </Box>
                    </Grid>
                    <Grid item xs={6}>
                      <Box sx={{ bgcolor: alpha(theme.palette.primary.main, 0.03), p: 1, borderRadius: 1.5 }}>
                        <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.55rem' }}>
                          {viewMode === 'summary' ? 'Last Out' : 'Check Out'}
                        </Typography>
                        {(viewMode === 'summary' ? report.lastOut : report.check_out_time) ? (
                          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                            <CheckOutIcon sx={{ color: "#ef4444", fontSize: 14 }} />
                            <Typography variant="body2" noWrap sx={{ fontSize: '0.7rem', color: 'text.primary' }}>
                              {viewMode === 'summary'
                                ? new Date(report.lastOut).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
                                : formatDisplayDate(report.check_out_time)}
                            </Typography>
                          </Box>
                        ) : (
                          <Typography variant="caption" sx={{ fontSize: '0.65rem', color: 'text.secondary' }}>-</Typography>
                        )}
                      </Box>
                    </Grid>
                  </Grid>

                  {/* Distance */}
                  <Box sx={{
                    bgcolor: alpha(theme.palette.primary.main, 0.03),
                    p: 1,
                    borderRadius: 1.5,
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}>
                    <DistanceIcon sx={{ color: theme.palette.primary.main, fontSize: 16 }} />
                    <Typography variant="body2" fontWeight={500} sx={{ fontSize: '0.75rem', color: 'text.primary' }}>
                      {viewMode === 'summary'
                        ? (report.totalDistance ? `${report.totalDistance.toFixed(2)} km` : "0 km")
                        : (report.tracker?.total_distance ? `${report.tracker.total_distance.toFixed(2)} km` : "0 km")
                      }
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </Box>
  );
};

const Reports = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Responsive breakpoints
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

  const [showFirstRenderLoader, setShowFirstRenderLoader] = useState(true);
  const [viewMode, setViewMode] = useState("summary");
  const { reports = [], summaryReports = [], pagination = {}, loading = false, summary = {} } = useSelector((state) => state.report || {});

  const [currentPage, setCurrentPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [dateFilterAnchor, setDateFilterAnchor] = useState(null);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [dateRange, setDateRange] = useState({ fromDate: "", toDate: "" });
  const [searchQuery, setSearchQuery] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);
  const [sortOrder, setSortOrder] = useState("desc");

  const debouncedSearchQuery = useDebounce(searchQuery, 500);
  const today = new Date();
  today.setHours(23, 59, 59, 999);

  // Get user role and effective adminId
  const storedUser = localStorage.getItem('user');
  const parsedUser = storedUser ? JSON.parse(storedUser) : null;
  const role_id = parsedUser?.role_id;
  const rawAdminId = parsedUser?.adminId;
  const resolvedAdminId = typeof rawAdminId === 'object' ? rawAdminId?._id || rawAdminId?.id : rawAdminId;
  const effectiveAdminId = Number(role_id) === 3 ? resolvedAdminId : (parsedUser?._id || parsedUser?.id);

  // Handle view details navigation
  const handleViewDetails = (report) => {
    navigate('/report-locations', {
      state: {
        sessionId: report.user?.sessionId,
        userId: report.user?._id,
        userName: report.user?.name,
        userEmail: report.user?.email,
        sessionData: {
          _id: report._id,
          sessionId: report.user?.sessionId,
          startTime: report.check_in_time,
          endTime: report.check_out_time,
          totalDistance: report.totalDistance,
          duration: report.duration,
          remark: report.remark,
          locations: report.locations,
          photos: report.photos
        }
      }
    });
  };

  // Fetch reports using new API
  useEffect(() => {
    if (!effectiveAdminId) return;

    if (viewMode === 'summary') {
      dispatch(
        getUserReportsSummaryByAdminId({
          adminId: effectiveAdminId,
          page: currentPage + 1,
          limit: rowsPerPage,
          search: debouncedSearchQuery || undefined,
          fromDate: dateRange.fromDate,
          toDate: dateRange.toDate,
        })
      );
    } else {
      dispatch(
        getUserReportsByAdminId({
          adminId: effectiveAdminId,
          page: currentPage + 1,
          limit: rowsPerPage,
          search: debouncedSearchQuery || undefined,
          fromDate: dateRange.fromDate,
          toDate: dateRange.toDate,
        })
      );
    }

    const timer = setTimeout(() => {
      setShowFirstRenderLoader(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [dispatch, currentPage, rowsPerPage, dateRange.fromDate, dateRange.toDate, debouncedSearchQuery, effectiveAdminId, viewMode]);

  // Memoized sorted reports
  const sortedReports = useMemo(() => {
    if (!reports || reports.length === 0) return [];

    return [...reports].sort((a, b) => {
      const dateA = new Date(a.check_in_time || a.createdAt || 0);
      const dateB = new Date(b.check_in_time || b.createdAt || 0);

      if (sortOrder === 'asc') {
        return dateA - dateB;
      } else {
        return dateB - dateA;
      }
    });
  }, [reports, sortOrder]);



  const handleChangePage = (event, newPage) => {
    setCurrentPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setCurrentPage(0);
  };

  const handleDateFilterClick = (event) => {
    setDateFilterAnchor(event.currentTarget);
  };

  const handleDateFilterClose = () => {
    setDateFilterAnchor(null);
  };

  const applyDateFilter = () => {
    const newDateRange = {
      fromDate: startDate ? formatDateLocal(startDate) : "",
      toDate: endDate ? formatDateLocal(endDate) : ""
    };
    setDateRange(newDateRange);
    handleDateFilterClose();
    setCurrentPage(0);
  };

  const clearDateFilter = () => {
    setStartDate(null);
    setEndDate(null);
    setDateRange({ fromDate: "", toDate: "" });
    handleDateFilterClose();
    setCurrentPage(0);
  };

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
    setCurrentPage(0);
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    setCurrentPage(0);
  };

  const handleSort = () => {
    setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
  };

  const handleClearAllFilters = () => {
    setSearchQuery("");
    setStartDate(null);
    setEndDate(null);
    setDateRange({ fromDate: "", toDate: "" });
    setSortOrder("desc");
    setCurrentPage(0);
    if (dateFilterAnchor) {
      handleDateFilterClose();
    }
    toast.success("All filters cleared successfully", {
      position: "top-right",
      autoClose: 2000,
    });
  };

  const handleDownloadPDF = async () => {
    setIsDownloading(true);

    try {
      const doc = new jsPDF();

      doc.setFontSize(18);
      doc.setTextColor(theme.palette.primary.main);
      doc.setFont(undefined, "bold");
      doc.text("Team Trackify", 105, 15, { align: "center" });

      doc.setFont(undefined, "normal");
      doc.setTextColor(0, 0, 0);

      doc.setFontSize(16);
      doc.text("User Reports", 105, 25, { align: "center" });

      doc.setFontSize(10);
      doc.text(`Generated on: ${new Date().toLocaleString()}`, 105, 35, {
        align: "center",
      });

      if (dateRange.fromDate || dateRange.toDate) {
        doc.setFontSize(10);
        doc.text(
          `Date range: ${dateRange.fromDate ? formatDateDDMMYYYY(dateRange.fromDate) : "Start"} - ${dateRange.toDate ? formatDateDDMMYYYY(dateRange.toDate) : "End"}`,
          105,
          45,
          { align: "center" }
        );
      }

      const isSummary = viewMode === 'summary';
      const headers = isSummary
        ? ["#", "User Name", "Email", "Date", "First In", "Last Out", "Sessions", "Distance (km)"]
        : ["#", "User Name", "Email", "Check In", "Check Out", "Distance (km)"];

      const dataToExport = isSummary ? summaryReports : sortedReports;

      const data = dataToExport.map((report, index) => isSummary
        ? [
          index + 1,
          report.user?.name || "-",
          report.user?.email || "-",
          report.date ? formatDisplayDate(report.date) : "-",
          report.firstIn ? formatDateTimeDDMMYYYY(report.firstIn) : "-",
          report.lastOut ? formatDateTimeDDMMYYYY(report.lastOut) : "-",
          `${report.sessionsCount} sessions`,
          report.totalDistance ? `${report.totalDistance.toFixed(2)}` : "-",
        ]
        : [
          index + 1,
          report.user?.name || "-",
          report.user?.email || "-",
          report.check_in_time ? formatDateTimeDDMMYYYY(report.check_in_time) : "-",
          report.check_out_time ? formatDateTimeDDMMYYYY(report.check_out_time) : "-",
          report.tracker?.total_distance ? `${report.tracker.total_distance.toFixed(2)}` : "-",
        ]
      );

      const hex = theme.palette.primary.main.replace("#", "");
      const primaryRgb =
        hex.length === 6
          ? [
            parseInt(hex.slice(0, 2), 16),
            parseInt(hex.slice(2, 4), 16),
            parseInt(hex.slice(4, 6), 16),
          ]
          : [84, 65, 97];

      autoTable(doc, {
        head: [headers],
        body: data,
        startY: dateRange.fromDate || dateRange.toDate ? 55 : 45,
        styles: {
          cellPadding: 2,
          fontSize: 9,
          valign: "middle",
          halign: "left",
        },
        headStyles: {
          fillColor: primaryRgb,
          textColor: 255,
          fontStyle: "bold",
        },
        alternateRowStyles: {
          fillColor: [250, 246, 248],
        },
      });

      const filename = `user-reports-${new Date().toISOString().split("T")[0]}.pdf`;
      doc.save(filename);

      toast.success("PDF downloaded successfully");
    } catch (error) {
      console.error("Error generating PDF:", error);
      toast.error("Failed to download PDF");
    } finally {
      setIsDownloading(false);
    }
  };

  const formatDisplayDate = (dateString) => {
    if (!dateString) return "-";
    return formatDateDDMMYYYY(dateString);
  };

  const formatDisplayDateTime = (dateString) => {
    if (!dateString) return "-";
    return formatDateTimeDDMMYYYY(dateString);
  };

  const hasActiveFilter = dateRange.fromDate || dateRange.toDate || searchQuery || sortOrder !== 'desc';

  // First render loader
  if (showFirstRenderLoader) {
    return (
      <Box sx={{ p: { xs: 1, sm: 2, md: 2.5 } }}>
        <Box sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', sm: 'center' },
          mb: { xs: 2, sm: 2.5 },
          gap: 2
        }}>
          <Box>
            <Typography
              variant="h5"
              fontWeight={700}
              gutterBottom
              sx={{
                background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontSize: { xs: '1.3rem', sm: '1.5rem', md: '1.8rem' }
              }}
            >
              User Reports
            </Typography>
          </Box>
          <HeaderButtonSkeleton isMobile={isMobile} />
        </Box>
        <SearchFilterSkeleton isMobile={isMobile} />
        <Paper
          elevation={0}
          sx={{
            borderRadius: { xs: 2, sm: 2.5 },
            border: "1px solid",
            borderColor: alpha(theme.palette.primary.main, 0.1),
            overflow: "hidden",
          }}
        >
          {isMobile ? <MobileCardSkeleton /> : (
            <>
              <TableContainer>
                <Table sx={{ minWidth: isTablet ? 800 : 900 }}>
                  <TableHead>
                    <TableRow sx={{ bgcolor: alpha(theme.palette.primary.main, 0.05) }}>
                      <TableCell sx={{ fontWeight: 600, fontSize: '0.75rem', color: theme.palette.primary.main }}>#</TableCell>
                      <TableCell sx={{ fontWeight: 600, fontSize: '0.75rem', color: theme.palette.primary.main }}>User</TableCell>
                      <TableCell sx={{ fontWeight: 600, fontSize: '0.75rem', color: theme.palette.primary.main }}>Email</TableCell>
                      <TableCell sx={{ fontWeight: 600, fontSize: '0.75rem', color: theme.palette.primary.main }}>Check In</TableCell>
                      <TableCell sx={{ fontWeight: 600, fontSize: '0.75rem', color: theme.palette.primary.main }}>Check Out</TableCell>
                      <TableCell sx={{ fontWeight: 600, fontSize: '0.75rem', color: theme.palette.primary.main }}>Distance</TableCell>
                      <TableCell sx={{ fontWeight: 600, fontSize: '0.75rem', color: theme.palette.primary.main }}>Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {[1, 2, 3, 4, 5].map((item) => (
                      <TableRowSkeleton key={item} />
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
              <Box sx={{ p: 1.5, borderTop: "1px solid", borderColor: alpha(theme.palette.primary.main, 0.1) }}>
                <Skeleton variant="rounded" width="100%" height={48} sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1) }} />
              </Box>
            </>
          )}
        </Paper>
      </Box>
    );
  }

  return (
    <Box sx={{ p: { xs: 1, sm: 2, md: 2.5 } }}>
      {/* Header */}
      <Box sx={{
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: 'space-between',
        alignItems: { xs: 'flex-start', sm: 'center' },
        mb: { xs: 2, sm: 2.5 },
        gap: 2
      }}>
        <Box>
          <Typography
            variant="h5"
            fontWeight={700}
            gutterBottom
            sx={{
              color: "text.primary",
              fontSize: { xs: '1.3rem', sm: '1.5rem', md: '1.8rem' }
            }}
          >
            User Reports
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.65rem', sm: '0.7rem' } }}>
            View all user check-in/check-out reports and activity
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: { xs: 'stretch', sm: 'center' },
            gap: 1.25,
            width: { xs: '100%', sm: 'auto' },
          }}
        >
          {/* View Mode Toggle */}
          <Box sx={{ display: 'flex', width: { xs: '100%', sm: 'auto' } }}>
            <Button
              variant={viewMode === 'summary' ? 'contained' : 'outlined'}
              onClick={() => setViewMode('summary')}
              startIcon={<BarChartIcon sx={{ fontSize: 16, color: viewMode === 'summary' ? theme.palette.warning.light : 'inherit' }} />}
              sx={{
                flex: { xs: 1, sm: 'none' },
                height: 34,
                borderRadius: '8px 0 0 8px',
                px: { xs: 2, sm: 2.5 },
                fontSize: { xs: '0.72rem', sm: '0.75rem' },
                bgcolor: viewMode === 'summary' ? theme.palette.primary.main : 'transparent',
                color: viewMode === 'summary' ? 'white' : theme.palette.primary.main,
                borderColor: viewMode === 'summary' ? theme.palette.primary.main : alpha(theme.palette.primary.main, 0.4),
                textTransform: 'none',
                fontWeight: 600,
                boxShadow: 'none',
                '&:hover': {
                  bgcolor: viewMode === 'summary' ? theme.palette.primary.dark : alpha(theme.palette.primary.main, 0.04),
                  borderColor: viewMode === 'summary' ? theme.palette.primary.dark : theme.palette.primary.main,
                  boxShadow: 'none',
                },
              }}
            >
              Summary
            </Button>
            <Button
              variant={viewMode === 'details' ? 'contained' : 'outlined'}
              onClick={() => setViewMode('details')}
              startIcon={<ListIcon sx={{ fontSize: 16, color: viewMode === 'details' ? theme.palette.warning.light : 'inherit' }} />}
              sx={{
                flex: { xs: 1, sm: 'none' },
                height: 34,
                borderRadius: '0 8px 8px 0',
                px: { xs: 2, sm: 2.5 },
                fontSize: { xs: '0.72rem', sm: '0.75rem' },
                bgcolor: viewMode === 'details' ? theme.palette.primary.main : 'transparent',
                color: viewMode === 'details' ? 'white' : theme.palette.primary.main,
                borderColor: viewMode === 'details' ? theme.palette.primary.main : alpha(theme.palette.primary.main, 0.4),
                borderLeft: viewMode === 'details' ? undefined : 'none',
                marginLeft: viewMode === 'details' ? 0 : '-1px',
                textTransform: 'none',
                fontWeight: 600,
                boxShadow: 'none',
                '&:hover': {
                  bgcolor: viewMode === 'details' ? theme.palette.primary.dark : alpha(theme.palette.primary.main, 0.04),
                  borderColor: viewMode === 'details' ? theme.palette.primary.dark : theme.palette.primary.main,
                  boxShadow: 'none',
                },
              }}
            >
              Details
            </Button>
          </Box>

          <Button
            variant="contained"
            startIcon={isDownloading ? <CircularProgress size={16} sx={{ color: "white" }} /> : <DownloadIcon sx={{ fontSize: 16 }} />}
            onClick={handleDownloadPDF}
            disabled={loading || isDownloading}
            size="small"
            sx={{
              bgcolor: theme.palette.primary.main,
              fontSize: { xs: '0.65rem', sm: '0.7rem' },
              height: 34,
              minWidth: { xs: '100%', sm: 120 },
              "&:hover": { bgcolor: theme.palette.primary.dark }
            }}
          >
            {isDownloading ? "Downloading..." : "Download PDF"}
          </Button>
        </Box>
      </Box>

      {/* Summary Cards */}
      <SummaryCards summary={summary} loading={loading} />

      {/* Search and Filters */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 1.5, sm: 1.5 },
          mb: { xs: 2, sm: 2.5 },
          borderRadius: { xs: 2, sm: 2.5 },
          border: '1px solid',
          borderColor: alpha(theme.palette.primary.main, 0.1),
        }}
      >
        <Box sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          flexWrap: { xs: 'wrap', md: 'nowrap' }
        }}>
          <TextField
            fullWidth
            placeholder="Search by user name or email..."
            value={searchQuery}
            onChange={handleSearchChange}
            size="small"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: theme.palette.primary.main, fontSize: 18 }} />
                </InputAdornment>
              ),
              endAdornment: searchQuery && (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={handleClearSearch} sx={{ p: 0.5 }}>
                    <CloseIcon sx={{ fontSize: 14 }} />
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              flex: 1,
              minWidth: { xs: '100%', md: 200 },
              '& .MuiOutlinedInput-root': {
                borderRadius: { xs: 2, sm: 2.5 },
                bgcolor: alpha(theme.palette.primary.main, 0.05),
                fontSize: { xs: '0.75rem', sm: '0.8rem' },
                height: 38,
              },
            }}
          />

          <Button
            variant="outlined"
            startIcon={<CalendarIcon sx={{ fontSize: 16 }} />}
            onClick={handleDateFilterClick}
            size="small"
            sx={{
              flexShrink: 0,
              borderColor: alpha(theme.palette.divider, 0.5),
              color: 'text.secondary',
              fontSize: { xs: '0.65rem', sm: '0.7rem' },
              height: 34,
              position: 'relative',
              whiteSpace: 'nowrap',
            }}
          >
            Date Filter
            {(dateRange.fromDate || dateRange.toDate) && (
              <Box sx={{
                position: 'absolute',
                top: -2,
                right: -2,
                width: 6,
                height: 6,
                borderRadius: '50%',
                bgcolor: '#ef4444',
                border: '1px solid white',
              }} />
            )}
          </Button>

          <Button
            variant="outlined"
            startIcon={sortOrder === 'asc' ? <ArrowUpwardIcon sx={{ fontSize: 16 }} /> : <ArrowDownwardIcon sx={{ fontSize: 16 }} />}
            onClick={handleSort}
            size="small"
            sx={{
              flexShrink: 0,
              borderColor: alpha(theme.palette.divider, 0.5),
              color: 'text.secondary',
              fontSize: { xs: '0.65rem', sm: '0.7rem' },
              height: 34,
              whiteSpace: 'nowrap',
            }}
          >
            Date {sortOrder === 'asc' ? '(Oldest)' : '(Latest)'}
          </Button>

          {hasActiveFilter && (
            <Button
              variant="contained"
              startIcon={<ClearIcon sx={{ fontSize: 16 }} />}
              onClick={handleClearAllFilters}
              size="small"
              sx={{
                flexShrink: 0,
                bgcolor: alpha(theme.palette.error.main, 0.1),
                color: theme.palette.error.main,
                fontSize: { xs: '0.65rem', sm: '0.7rem' },
                height: 34,
                whiteSpace: 'nowrap',
              }}
            >
              Clear All
            </Button>
          )}

          <Button
            variant="outlined"
            size="small"
            sx={{
              flexShrink: 0,
              borderColor: alpha(theme.palette.divider, 0.5),
              color: 'text.secondary',
              fontSize: { xs: '0.65rem', sm: '0.7rem' },
              height: 34,
              whiteSpace: 'nowrap',
            }}
          >
            {pagination?.totalItems || sortedReports.length} Results
          </Button>
        </Box>
      </Paper>

      {/* Date Filter Menu */}
      <Menu
        anchorEl={dateFilterAnchor}
        open={Boolean(dateFilterAnchor)}
        onClose={handleDateFilterClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        PaperProps={{
          sx: {
            p: 0,
            mt: 1,
            width: { xs: 280, sm: 310 },
            borderRadius: 3,
            overflow: 'hidden',
            bgcolor: '#FFFFFF',
            boxShadow: '0 16px 40px rgba(84, 65, 97, 0.16)',
            border: '1px solid',
            borderColor: alpha(theme.palette.primary.main, 0.14),
          },
        }}
        MenuListProps={{ sx: { p: 0 } }}
      >
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          {/* Stylish Header */}
          <Box
            sx={{
              px: 1.5,
              py: 0.9,
              bgcolor: theme.palette.primary.main,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box
                sx={{
                  width: 24,
                  height: 24,
                  borderRadius: 1.25,
                  bgcolor: alpha(theme.palette.warning.light, 0.2),
                  color: theme.palette.warning.light,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <CalendarIcon sx={{ fontSize: 14 }} />
              </Box>
              <Typography sx={{ color: '#FFFFFF', fontWeight: 700, fontSize: '0.8rem' }}>
                Filter by Date
              </Typography>
            </Box>
            <IconButton
              size="small"
              onClick={handleDateFilterClose}
              sx={{ color: 'rgba(255,255,255,0.75)', p: 0.35, '&:hover': { color: '#FFFFFF', bgcolor: 'rgba(255,255,255,0.12)' } }}
            >
              <CloseIcon sx={{ fontSize: 15 }} />
            </IconButton>
          </Box>

          <Box sx={{ p: 1.25 }}>
            {/* Quick Presets */}
            <Box sx={{ display: 'flex', gap: 0.6, mb: 1, flexWrap: 'wrap' }}>
              {[
                {
                  label: 'Today',
                  apply: () => {
                    const now = new Date();
                    setStartDate(now);
                    setEndDate(now);
                  },
                },
                {
                  label: 'Last 7 Days',
                  apply: () => {
                    const end = new Date();
                    const start = new Date();
                    start.setDate(end.getDate() - 6);
                    setStartDate(start);
                    setEndDate(end);
                  },
                },
                {
                  label: 'This Month',
                  apply: () => {
                    const end = new Date();
                    const start = new Date(end.getFullYear(), end.getMonth(), 1);
                    setStartDate(start);
                    setEndDate(end);
                  },
                },
              ].map((preset) => (
                <Chip
                  key={preset.label}
                  label={preset.label}
                  size="small"
                  onClick={preset.apply}
                  sx={{
                    height: 24,
                    fontSize: '0.68rem',
                    fontWeight: 600,
                    bgcolor: alpha(theme.palette.primary.main, 0.06),
                    color: theme.palette.primary.main,
                    border: '1px solid',
                    borderColor: alpha(theme.palette.primary.main, 0.16),
                    cursor: 'pointer',
                    '&:hover': {
                      bgcolor: theme.palette.primary.main,
                      color: '#FFFFFF',
                    },
                  }}
                />
              ))}
            </Box>

            <Box sx={{ mb: 0.9 }}>
              <Typography
                variant="caption"
                sx={{ display: 'block', fontSize: '0.66rem', color: theme.palette.text.primary, fontWeight: 700, mb: 0.3 }}
              >
                Start Date
              </Typography>
              <DatePicker
                maxDate={today}
                value={startDate}
                onChange={setStartDate}
                slotProps={{
                  popper: {
                    sx: {
                      '& .MuiPaper-root': {
                        borderRadius: 3,
                        boxShadow: '0 16px 40px rgba(84, 65, 97, 0.2)',
                        border: `1px solid ${alpha(theme.palette.primary.main, 0.12)}`,
                      },
                      '& .MuiPickersDay-root.Mui-selected': {
                        bgcolor: `${theme.palette.primary.main} !important`,
                        color: '#FFFFFF',
                        fontWeight: 700,
                      },
                      '& .MuiPickersDay-today': {
                        borderColor: `${theme.palette.warning.light} !important`,
                      },
                    },
                  },
                  textField: {
                    fullWidth: true,
                    size: 'small',
                    sx: {
                      '& .MuiPickersOutlinedInput-root, & .MuiOutlinedInput-root': {
                        height: 32,
                        minHeight: 32,
                        borderRadius: 1.5,
                        bgcolor: '#FAF6F8',
                        fontSize: '0.74rem',
                        '& fieldset': { borderColor: alpha(theme.palette.primary.main, 0.2) },
                        '&:hover fieldset': { borderColor: theme.palette.primary.main },
                        '&.Mui-focused fieldset': { borderColor: theme.palette.primary.main, borderWidth: '1.5px' },
                      },
                      '& .MuiPickersSectionList-root': { py: 0.35, fontSize: '0.74rem', color: theme.palette.text.primary },
                      '& .MuiInputBase-input': { fontSize: '0.74rem', py: 0.35, color: theme.palette.text.primary, fontWeight: 500 },
                      '& .MuiIconButton-root': { color: theme.palette.primary.main, p: 0.4 },
                      '& .MuiSvgIcon-root': { fontSize: 16 },
                    },
                  },
                }}
              />
            </Box>

            <Box sx={{ mb: 1.1 }}>
              <Typography
                variant="caption"
                sx={{ display: 'block', fontSize: '0.66rem', color: theme.palette.text.primary, fontWeight: 700, mb: 0.3 }}
              >
                End Date
              </Typography>
              <DatePicker
                maxDate={today}
                value={endDate}
                onChange={setEndDate}
                slotProps={{
                  popper: {
                    sx: {
                      '& .MuiPaper-root': {
                        borderRadius: 3,
                        boxShadow: '0 16px 40px rgba(84, 65, 97, 0.2)',
                        border: `1px solid ${alpha(theme.palette.primary.main, 0.12)}`,
                      },
                      '& .MuiPickersDay-root.Mui-selected': {
                        bgcolor: `${theme.palette.primary.main} !important`,
                        color: '#FFFFFF',
                        fontWeight: 700,
                      },
                      '& .MuiPickersDay-today': {
                        borderColor: `${theme.palette.warning.light} !important`,
                      },
                    },
                  },
                  textField: {
                    fullWidth: true,
                    size: 'small',
                    sx: {
                      '& .MuiPickersOutlinedInput-root, & .MuiOutlinedInput-root': {
                        height: 32,
                        minHeight: 32,
                        borderRadius: 1.5,
                        bgcolor: '#FAF6F8',
                        fontSize: '0.74rem',
                        '& fieldset': { borderColor: alpha(theme.palette.primary.main, 0.2) },
                        '&:hover fieldset': { borderColor: theme.palette.primary.main },
                        '&.Mui-focused fieldset': { borderColor: theme.palette.primary.main, borderWidth: '1.5px' },
                      },
                      '& .MuiPickersSectionList-root': { py: 0.35, fontSize: '0.74rem', color: theme.palette.text.primary },
                      '& .MuiInputBase-input': { fontSize: '0.74rem', py: 0.35, color: theme.palette.text.primary, fontWeight: 500 },
                      '& .MuiIconButton-root': { color: theme.palette.primary.main, p: 0.4 },
                      '& .MuiSvgIcon-root': { fontSize: 16 },
                    },
                  },
                }}
              />
            </Box>

            <Box
              sx={{
                display: 'flex',
                gap: 0.75,
                pt: 1,
                borderTop: '1px solid',
                borderColor: alpha(theme.palette.primary.main, 0.1),
              }}
            >
              <Button
                fullWidth
                size="small"
                variant="outlined"
                onClick={clearDateFilter}
                sx={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  borderRadius: '999px',
                  textTransform: 'none',
                  color: theme.palette.text.secondary,
                  borderColor: alpha(theme.palette.primary.main, 0.22),
                  height: 34,
                  '&:hover': {
                    borderColor: theme.palette.primary.main,
                    bgcolor: alpha(theme.palette.primary.main, 0.04),
                  },
                }}
              >
                Clear
              </Button>
              <Button
                fullWidth
                size="small"
                variant="contained"
                onClick={applyDateFilter}
                sx={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  borderRadius: '999px',
                  textTransform: 'none',
                  bgcolor: theme.palette.primary.main,
                  height: 34,
                  boxShadow: 'none',
                  '&:hover': {
                    bgcolor: theme.palette.primary.dark,
                    boxShadow: 'none',
                  },
                }}
              >
                Apply
              </Button>
            </Box>
          </Box>
        </LocalizationProvider>
      </Menu>

      {/* Reports Table/Card View */}
      <Paper
        elevation={0}
        sx={{
          borderRadius: { xs: 2, sm: 2.5 },
          border: '1px solid',
          borderColor: alpha(theme.palette.primary.main, 0.1),
          overflow: 'hidden',
        }}
      >
        {loading && <LinearProgress sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1), "& .MuiLinearProgress-bar": { bgcolor: theme.palette.primary.main }, height: 2 }} />}

        {!loading && (viewMode === 'details' ? sortedReports.length > 0 : summaryReports.length > 0) ? (
          <>
            {isMobile ? (
              <MobileCardView reports={viewMode === 'details' ? sortedReports : summaryReports} currentPage={currentPage} rowsPerPage={rowsPerPage} onViewDetails={handleViewDetails} viewMode={viewMode} />
            ) : (
              <TableContainer sx={{
                overflowX: 'auto',
                maxHeight: { xs: '450px', sm: '500px', md: '550px' },
              }}>
                <Table sx={{ minWidth: isTablet ? 800 : 900 }}>
                  <TableHead>
                    <TableRow sx={{ bgcolor: alpha(theme.palette.primary.main, 0.05) }}>
                      <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.7rem', sm: '0.75rem' }, color: theme.palette.primary.main, py: 1.5 }}>#</TableCell>
                      <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.7rem', sm: '0.75rem' }, color: theme.palette.primary.main, py: 1.5 }}>User</TableCell>
                      <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.7rem', sm: '0.75rem' }, color: theme.palette.primary.main, py: 1.5 }}>Email</TableCell>
                      {viewMode === 'summary' ? (
                        <>
                          <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.7rem', sm: '0.75rem' }, color: theme.palette.primary.main, py: 1.5 }}>Date</TableCell>
                          <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.7rem', sm: '0.75rem' }, color: theme.palette.primary.main, py: 1.5 }}>First In</TableCell>
                          <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.7rem', sm: '0.75rem' }, color: theme.palette.primary.main, py: 1.5 }}>Last Out</TableCell>
                          <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.7rem', sm: '0.75rem' }, color: theme.palette.primary.main, py: 1.5 }}>Sessions</TableCell>
                        </>
                      ) : (
                        <>
                          <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.7rem', sm: '0.75rem' }, color: theme.palette.primary.main, py: 1.5 }}>Check In</TableCell>
                          <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.7rem', sm: '0.75rem' }, color: theme.palette.primary.main, py: 1.5 }}>Check Out</TableCell>
                        </>
                      )}
                      <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.7rem', sm: '0.75rem' }, color: theme.palette.primary.main, py: 1.5 }}>Distance</TableCell>
                      {viewMode === 'details' && (
                        <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.7rem', sm: '0.75rem' }, color: theme.palette.primary.main, py: 1.5 }}>Action</TableCell>
                      )}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <AnimatePresence>
                      {(viewMode === 'details' ? sortedReports : summaryReports).map((report, index) => (
                        <motion.tr
                          key={report._id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2, delay: index * 0.02 }}
                          style={{
                            backgroundColor: index % 2 === 0 ? "transparent" : alpha(theme.palette.primary.main, 0.02),
                          }}
                        >
                          <TableCell sx={{ fontSize: { xs: '0.65rem', sm: '0.7rem' }, py: 1.2 }}>
                            {currentPage * rowsPerPage + index + 1}
                          </TableCell>
                          <TableCell sx={{ py: 1.2 }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
                              <Avatar
                                src={report.user?.avtar}
                                sx={{
                                  width: { xs: 30, sm: 32 },
                                  height: { xs: 30, sm: 32 },
                                  bgcolor: alpha(theme.palette.primary.main, 0.1),
                                  color: theme.palette.primary.main,
                                }}
                              >
                                {report.user?.name?.charAt(0) || <PersonIcon sx={{ fontSize: 14 }} />}
                              </Avatar>
                              <Typography variant="body2" fontWeight={500} sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem' }, color: 'text.primary' }}>
                                {report.user?.name || "-"}
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell sx={{ fontSize: { xs: '0.65rem', sm: '0.7rem' }, py: 1.2, color: 'text.secondary' }}>
                            {report.user?.email || "-"}
                          </TableCell>

                          {viewMode === 'summary' ? (
                            <>
                              <TableCell sx={{ py: 1.2 }}>
                                {report.date ? (
                                  <Chip
                                    size="small"
                                    icon={<CalendarIcon sx={{ fontSize: 14 }} />}
                                    label={formatDisplayDate(report.date)}
                                    sx={{
                                      bgcolor: alpha(theme.palette.primary.main, 0.1),
                                      color: theme.palette.primary.main,
                                      fontSize: { xs: '0.6rem', sm: '0.65rem' },
                                      height: 26,
                                    }}
                                  />
                                ) : (
                                  <Typography variant="caption" sx={{ fontSize: '0.65rem', color: 'text.secondary' }}>-</Typography>
                                )}
                              </TableCell>
                              <TableCell sx={{ py: 1.2 }}>
                                {report.firstIn ? (
                                  <Tooltip title={formatDisplayDateTime(report.firstIn)}>
                                    <Chip
                                      size="small"
                                      icon={<CheckInIcon sx={{ fontSize: 14 }} />}
                                      label={new Date(report.firstIn).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                                      sx={{
                                        bgcolor: alpha('#22c55e', 0.1),
                                        color: '#22c55e',
                                        fontSize: { xs: '0.6rem', sm: '0.65rem' },
                                        height: 26,
                                      }}
                                    />
                                  </Tooltip>
                                ) : (
                                  <Typography variant="caption" sx={{ fontSize: '0.65rem', color: 'text.secondary' }}>-</Typography>
                                )}
                              </TableCell>
                              <TableCell sx={{ py: 1.2 }}>
                                {report.lastOut ? (
                                  <Tooltip title={formatDisplayDateTime(report.lastOut)}>
                                    <Chip
                                      size="small"
                                      icon={<CheckOutIcon sx={{ fontSize: 14 }} />}
                                      label={new Date(report.lastOut).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                                      sx={{
                                        bgcolor: alpha('#ef4444', 0.1),
                                        color: '#ef4444',
                                        fontSize: { xs: '0.6rem', sm: '0.65rem' },
                                        height: 26,
                                      }}
                                    />
                                  </Tooltip>
                                ) : (
                                  <Typography variant="caption" sx={{ fontSize: '0.65rem', color: 'text.secondary' }}>-</Typography>
                                )}
                              </TableCell>
                              <TableCell sx={{ py: 1.2 }}>
                                <Chip
                                  size="small"
                                  icon={<TimelineIcon sx={{ fontSize: 14 }} />}
                                  label={`${report.sessionsCount} sessions`}
                                  sx={{
                                    bgcolor: alpha(theme.palette.info.main, 0.1),
                                    color: theme.palette.info.main,
                                    fontSize: { xs: '0.6rem', sm: '0.65rem' },
                                    height: 26,
                                  }}
                                />
                              </TableCell>
                            </>
                          ) : (
                            <>
                              <TableCell sx={{ py: 1.2 }}>
                                {report.check_in_time ? (
                                  <Tooltip title={formatDisplayDateTime(report.check_in_time)}>
                                    <Chip
                                      size="small"
                                      icon={<EventIcon sx={{ fontSize: 14 }} />}
                                      label={formatDisplayDate(report.check_in_time)}
                                      sx={{
                                        bgcolor: alpha(theme.palette.primary.main, 0.1),
                                        color: theme.palette.primary.main,
                                        fontSize: { xs: '0.6rem', sm: '0.65rem' },
                                        height: 26,
                                      }}
                                    />
                                  </Tooltip>
                                ) : (
                                  <Typography variant="caption" sx={{ fontSize: '0.65rem', color: 'text.secondary' }}>-</Typography>
                                )}
                              </TableCell>
                              <TableCell sx={{ py: 1.2 }}>
                                {report.check_out_time ? (
                                  <Tooltip title={formatDisplayDateTime(report.check_out_time)}>
                                    <Chip
                                      size="small"
                                      icon={<EventIcon sx={{ fontSize: 14 }} />}
                                      label={formatDisplayDate(report.check_out_time)}
                                      sx={{
                                        bgcolor: alpha(theme.palette.text.secondary, 0.1),
                                        color: theme.palette.text.secondary,
                                        fontSize: { xs: '0.6rem', sm: '0.65rem' },
                                        height: 26,
                                      }}
                                    />
                                  </Tooltip>
                                ) : (
                                  <Typography variant="caption" sx={{ fontSize: '0.65rem', color: 'text.secondary' }}>-</Typography>
                                )}
                              </TableCell>
                            </>
                          )}

                          <TableCell sx={{ py: 1.2 }}>
                            {((viewMode === 'summary' ? report.totalDistance : report.tracker?.total_distance) || 0) > 0 ? (
                              <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
                                <DistanceIcon sx={{ color: theme.palette.primary.main, fontSize: 16 }} />
                                <Typography variant="body2" sx={{ fontSize: { xs: '0.65rem', sm: '0.7rem' }, color: 'text.primary' }}>
                                  {(viewMode === 'summary' ? report.totalDistance : report.tracker.total_distance).toFixed(2)} km
                                </Typography>
                              </Box>
                            ) : (
                              <Typography variant="caption" sx={{ fontSize: '0.65rem', color: 'text.secondary' }}>0 km</Typography>
                            )}
                          </TableCell>

                          {viewMode === 'details' && (
                            <TableCell sx={{ py: 1.2 }}>
                              <Button
                                size="small"
                                variant="outlined"
                                startIcon={<ViewIcon sx={{ fontSize: 14 }} />}
                                onClick={() => handleViewDetails(report)}
                                sx={{
                                  fontSize: '0.65rem',
                                  py: 0.5,
                                  px: 1.5,
                                  minWidth: 'auto',
                                  borderColor: alpha(theme.palette.primary.main, 0.5),
                                  color: theme.palette.primary.main,
                                  '&:hover': {
                                    borderColor: theme.palette.primary.main,
                                    bgcolor: alpha(theme.palette.primary.main, 0.05),
                                  }
                                }}
                              >
                                View
                              </Button>
                            </TableCell>
                          )}
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </TableBody>
                </Table>
              </TableContainer>
            )}

            <TablePagination
              component="div"
              count={pagination?.totalItems || 0}
              page={currentPage}
              onPageChange={handleChangePage}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              rowsPerPageOptions={[5, 10, 25, 50]}
              sx={{
                borderTop: "1px solid",
                borderColor: alpha(theme.palette.primary.main, 0.1),
              }}
            />
          </>
        ) : !loading && (
          <Box sx={{ p: { xs: 3, sm: 4, md: 5 }, textAlign: "center" }}>
            <ReportIcon sx={{ fontSize: { xs: 40, sm: 48, md: 56 }, color: alpha(theme.palette.primary.main, 0.2), mb: 2 }} />
            <Typography variant="body1" color="text.primary" fontWeight={500} gutterBottom>
              No reports found
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Try adjusting your search or date filters
            </Typography>
          </Box>
        )}
      </Paper>
    </Box>
  );
};

export default Reports;