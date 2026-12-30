import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Button,
  Chip,
  Alert,
  AlertTitle,
  Paper,
  Divider,
  CircularProgress,
  Skeleton,
  alpha,
  useTheme,
  Stack,
  Avatar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  IconButton,
  Tooltip,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Pagination,
  InputAdornment,
} from "@mui/material";
import {
  CreditCard as CreditCardIcon,
  People as PeopleIcon,
  Add as AddIcon,
  CheckCircle as CheckCircleIcon,
  Check as CheckIcon,
  ArrowUpward as ArrowUpIcon,
  Info as InfoIcon,
  Warning as WarningIcon,
  Star as StarIcon,
  EmojiEvents as EmojiEventsIcon,
  LocalOffer as LocalOfferIcon,
  Build as BuildIcon,
  Refresh as RefreshIcon,
  Edit as EditIcon,
  History as HistoryIcon,
  Receipt as ReceiptIcon,
  TrendingUp as TrendingUpIcon,
  Savings as SavingsIcon,
  CalendarToday as CalendarIcon,
  Cancel as CancelIcon,
  Close as CloseIcon,
} from "@mui/icons-material";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllPlans,
  createCustomPlan,
  getUserCustomPlan,
  updateCustomPlan,
  cancelSubscription,
  getPriceHistory,
} from "../../redux/slices/planSlice";
import {
  createPaymentOrder,
  verifyPayment,
  getPaymentHistory,
  getAllPaymentHistory,
  getRevenueSummary,
  getPaymentById,
  createAddOnOrder,
  verifyAddOnPayment,
  clearPaymentState,
  clearOrderData,
  clearVerificationData,
  setPaymentStatus,
  updatePaymentStatus,
} from "../../redux/slices/paymentSlice";
import { checkUserSubscription } from "../../redux/slices/userSlice"; // ✅ import this thunk
import Loader from "../../components/common/Loader";
import { RAZORPAY_KEY_ID } from "../../utils/constants";
import { getUserById } from "../../redux/slices/userSlice";
import moment from "moment";
import { toast, ToastContainer } from "react-toastify";
import { useLocation, useNavigate } from "react-router-dom";
import CouponPopup from "../Admin/component/CouponPopup";

// ─────────────────────────────────────────────────────────────
// Plan Card Skeleton
// ─────────────────────────────────────────────────────────────
const PlanCardSkeleton = ({ isCustom = false }) => {
  return (
    <Grid item xs={12} md={6} lg={4} sx={{ display: "flex" }}>
      <Card
        elevation={0}
        sx={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          borderRadius: 3,
          border: "1px solid",
          borderColor: isCustom ? "rgba(206, 167, 44, 0.35)" : "rgba(255, 255, 255, 0.14)",
          bgcolor: isCustom ? "#282628" : "#7D7187",
          boxShadow: "0 12px 28px rgba(26, 22, 29, 0.12)",
        }}
      >
        <CardContent sx={{ p: 2.5, flexGrow: 1, display: "flex", flexDirection: "column" }}>
          {/* Header Row: Icon Avatar + Title/Subtitle + Duration Chip */}
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
              <Skeleton
                variant="circular"
                width={34}
                height={34}
                sx={{ bgcolor: "rgba(206, 167, 44, 0.24)" }}
              />
              <Box>
                <Skeleton variant="text" width={105} height={22} sx={{ bgcolor: "rgba(255, 255, 255, 0.18)" }} />
                <Skeleton variant="text" width={65} height={14} sx={{ bgcolor: "rgba(255, 255, 255, 0.12)" }} />
              </Box>
            </Box>
            <Skeleton
              variant="rounded"
              width={60}
              height={22}
              sx={{ borderRadius: "9999px", bgcolor: "rgba(255, 255, 255, 0.16)" }}
            />
          </Box>

          {/* Price & Duration */}
          <Box sx={{ mb: 2 }}>
            <Box sx={{ display: "flex", alignItems: "baseline", gap: 0.8 }}>
              <Skeleton variant="rounded" width={100} height={34} sx={{ borderRadius: 1.5, bgcolor: "rgba(206, 167, 44, 0.35)" }} />
              <Skeleton variant="text" width={48} height={18} sx={{ bgcolor: "rgba(255, 255, 255, 0.14)" }} />
            </Box>
          </Box>

          {/* Users Allowed Container */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              mb: 2,
              p: 1.1,
              bgcolor: "rgba(255, 255, 255, 0.08)",
              borderRadius: 2,
              border: "1px solid rgba(255, 255, 255, 0.1)",
            }}
          >
            <Skeleton variant="circular" width={16} height={16} sx={{ flexShrink: 0, bgcolor: "rgba(206, 167, 44, 0.35)" }} />
            <Skeleton variant="text" width="60%" height={16} sx={{ bgcolor: "rgba(255, 255, 255, 0.15)" }} />
          </Box>

          <Divider sx={{ mb: 1.75, borderColor: "rgba(255, 255, 255, 0.12)" }} />

          {/* Features Section */}
          <Box sx={{ flexGrow: 1 }}>
            <Skeleton variant="text" width={95} height={16} sx={{ mb: 1, bgcolor: "rgba(255, 255, 255, 0.18)" }} />
            <Stack spacing={0.9}>
              {[85, 70, 90].map((w, idx) => (
                <Box key={idx} sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
                  <Skeleton variant="circular" width={14} height={14} sx={{ bgcolor: "rgba(206, 167, 44, 0.32)", flexShrink: 0 }} />
                  <Skeleton variant="text" width={`${w}%`} height={14} sx={{ bgcolor: "rgba(255, 255, 255, 0.14)" }} />
                </Box>
              ))}
            </Stack>
          </Box>
        </CardContent>

        {/* Action Button */}
        <CardActions sx={{ p: 2.5, pt: 0 }}>
          <Skeleton
            variant="rounded"
            width="100%"
            height={38}
            sx={{ borderRadius: "9999px", bgcolor: "rgba(206, 167, 44, 0.32)" }}
          />
        </CardActions>
      </Card>
    </Grid>
  );
};

// ─────────────────────────────────────────────────────────────
// Custom Plan Popup
// ─────────────────────────────────────────────────────────────
// ─────────────────────────────────────────────────────────────
// Custom Plan Popup (matching Pricing page modal UI)
// ─────────────────────────────────────────────────────────────
const CustomPlanPopup = ({ open, onClose, onSubmit, planData, setPlanData, errors, isCreating, isEditing }) => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { basePrice, priceHistoryLoading } = useSelector((state) => state.plan || {});

  useEffect(() => {
    if (open && !basePrice) dispatch(getPriceHistory());
  }, [open, dispatch, basePrice]);

  useEffect(() => {
    if (open && !isEditing && !planData.minUsers) {
      setPlanData((prev) => ({ ...prev, minUsers: "1" }));
    }
  }, [open, isEditing, planData.minUsers, setPlanData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPlanData((prev) => ({ ...prev, [name]: value }));
  };

  const calculatePricePreview = () => {
    const minUsers = parseInt(planData.minUsers) || 0;
    const maxUsers = parseInt(planData.maxUsers) || 0;
    const durationValue = parseInt(planData.durationValue) || 0;
    const durationUnit = planData.durationUnit || "months";
    if (!minUsers || !maxUsers || !durationValue || !durationUnit) return 0;
    const userCount = maxUsers || minUsers || 1;
    const currentBasePrice = basePrice || 100;
    let totalMonths = 0;
    switch (durationUnit?.toLowerCase()) {
      case "month":
      case "months":
        totalMonths = durationValue;
        break;
      case "year":
      case "years":
        totalMonths = durationValue * 12;
        break;
      default:
        totalMonths = durationValue;
    }
    return Math.round(userCount * currentBasePrice * totalMonths);
  };

  const estimatedPrice = calculatePricePreview();
  const currentBasePrice = basePrice || 100;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 4,
          overflow: "hidden",
          boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
        },
      }}
    >
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pb: 1, pt: 3, px: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{ width: 48, height: 48, borderRadius: '50%', bgcolor: alpha(theme.palette.primary.main, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <BuildIcon sx={{ color: theme.palette.primary.main }} />
          </Box>
          <Box>
            <Typography variant="h6" fontWeight={700} sx={{ color: '#1a1a1a', fontSize: '1.25rem', letterSpacing: '-0.01em' }}>
              {isEditing ? "Edit Custom Plan" : "Create Custom Plan"}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.95rem' }}>
              Configure your team size and subscription duration
            </Typography>
          </Box>
        </Box>
        <IconButton onClick={onClose} sx={{ border: `1px solid ${alpha(theme.palette.divider, 0.8)}`, bgcolor: 'transparent', '&:hover': { bgcolor: alpha(theme.palette.divider, 0.2) } }}>
          <CloseIcon fontSize="small" sx={{ color: '#1a1a1a' }} />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: 3, px: 4 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" fontWeight={700} color="#1a1a1a" mb={1}>
              Min Users <span style={{ color: '#ff4d4f' }}>*</span>
            </Typography>
            <TextField
              fullWidth
              name="minUsers"
              type="number"
              value={planData.minUsers || ""}
              onChange={handleChange}
              error={!!errors.minUsers}
              helperText={errors.minUsers}
              size="medium"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PeopleIcon sx={{ color: '#94a3b8' }} fontSize="small" />
                  </InputAdornment>
                ),
                inputProps: { min: 1 },
                sx: { borderRadius: 2, bgcolor: '#ffffff' },
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" fontWeight={700} color="#1a1a1a" mb={1}>
              Max Users <span style={{ color: '#ff4d4f' }}>*</span>
            </Typography>
            <TextField
              fullWidth
              name="maxUsers"
              type="number"
              value={planData.maxUsers || ""}
              onChange={handleChange}
              error={!!errors.maxUsers}
              helperText={errors.maxUsers}
              size="medium"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PeopleIcon sx={{ color: '#94a3b8' }} fontSize="small" />
                  </InputAdornment>
                ),
                inputProps: { min: 1 },
                sx: { borderRadius: 2, bgcolor: '#ffffff' },
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" fontWeight={700} color="#1a1a1a" mb={1}>
              Duration <span style={{ color: '#ff4d4f' }}>*</span>
            </Typography>
            <TextField
              fullWidth
              name="durationValue"
              type="number"
              value={planData.durationValue || ""}
              onChange={handleChange}
              error={!!errors.durationValue}
              helperText={errors.durationValue}
              size="medium"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <CalendarIcon sx={{ color: '#94a3b8' }} fontSize="small" />
                  </InputAdornment>
                ),
                inputProps: { min: 1 },
                sx: { borderRadius: 2, bgcolor: '#ffffff' },
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" fontWeight={700} color="#1a1a1a" mb={1}>
              Duration Unit
            </Typography>
            <TextField
              select
              fullWidth
              name="durationUnit"
              value={planData.durationUnit || "months"}
              onChange={handleChange}
              size="medium"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <CalendarIcon sx={{ color: '#94a3b8' }} fontSize="small" />
                  </InputAdornment>
                ),
                sx: { borderRadius: 2, bgcolor: '#ffffff' },
              }}
            >
              <MenuItem value="months">months</MenuItem>
              <MenuItem value="years">years</MenuItem>
            </TextField>
          </Grid>

          {planData.minUsers && planData.maxUsers && planData.durationValue && (
            <Grid item xs={12} sx={{ mt: 1 }}>
              <Box sx={{ p: 3, bgcolor: '#f4f9fd', borderRadius: 3, border: `1px solid ${alpha(theme.palette.primary.main, 0.15)}` }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                  <Typography variant="body1" fontWeight={600} color="text.secondary">
                    Estimated Price:
                  </Typography>
                  <Chip
                    label="DYNAMIC PRICING"
                    size="small"
                    sx={{
                      fontWeight: 700,
                      fontSize: '0.75rem',
                      color: theme.palette.primary.main,
                      bgcolor: alpha(theme.palette.primary.main, 0.1),
                      borderRadius: 1.5,
                      px: 0.5,
                    }}
                  />
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'baseline', mb: 1 }}>
                  <Typography variant="h3" fontWeight={800} sx={{ color: '#1a1a1a', mr: 1, letterSpacing: '-0.02em' }}>
                    ₹{estimatedPrice.toLocaleString()}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" fontWeight={500}>
                    /{planData.durationValue} {planData.durationUnit || "months"}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3, fontSize: '0.95rem' }}>
                  Based on {planData.maxUsers} users × ₹{currentBasePrice} (base price) × {planData.durationValue} {planData.durationUnit || "months"}
                </Typography>

                <Box sx={{ display: 'flex', gap: 2.5, flexWrap: 'wrap' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CheckCircleIcon sx={{ color: '#ff6b6b', fontSize: 20 }} />
                    <Typography variant="body2" fontWeight={600} color="text.secondary">
                      Flexible user limits
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CheckCircleIcon sx={{ color: '#ff6b6b', fontSize: 20 }} />
                    <Typography variant="body2" fontWeight={600} color="text.secondary">
                      Custom duration settings
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CheckCircleIcon sx={{ color: '#ff6b6b', fontSize: 20 }} />
                    <Typography variant="body2" fontWeight={600} color="text.secondary">
                      Personalized support
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>
          )}
        </Grid>
      </DialogContent>

      <DialogActions sx={{ p: 4, pt: 1, gap: 2 }}>
        <Button
          onClick={onClose}
          variant="outlined"
          sx={{
            borderRadius: 2,
            flex: 1,
            py: 1.5,
            fontWeight: 700,
            fontSize: '1rem',
            borderColor: alpha(theme.palette.divider, 0.8),
            color: 'text.secondary',
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={onSubmit}
          variant="contained"
          disabled={isCreating}
          sx={{
            flex: 1,
            py: 1.5,
            fontSize: '1rem',
            borderRadius: 2,
            bgcolor: theme.palette.primary.dark,
            fontWeight: 700,
            boxShadow: `0 8px 16px -4px ${alpha(theme.palette.primary.dark, 0.4)}`,
          }}
        >
          {isCreating ? <CircularProgress size={24} color="inherit" /> : isEditing ? "Update Plan" : "Create Plan"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ─────────────────────────────────────────────────────────────
// Payment History Dialog
// ─────────────────────────────────────────────────────────────
const PaymentHistoryDialog = ({ open, onClose, paymentHistory, loading }) => {
  const theme = useTheme();
  const limitedPaymentHistory = paymentHistory?.slice(0, 10) || [];

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="sm" 
      fullWidth 
      PaperProps={{ 
        sx: { 
          borderRadius: 3.5, 
          overflow: "hidden",
          boxShadow: "0 12px 40px rgba(0,0,0,0.12)"
        } 
      }}
    >
      <DialogTitle
        sx={{
          color: "text.primary",
          py: 1.75,
          px: 2.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1.5,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
          <HistoryIcon sx={{ fontSize: 20 }} />
          <Typography variant="subtitle1" fontWeight="700" sx={{ fontSize: "1rem" }}>Payment History</Typography>
        </Box>
        <IconButton 
          size="small" 
          onClick={onClose} 
          sx={{ color: "white", "&:hover": { bgcolor: "rgba(255,255,255,0.15)" } }}
        >
          <CloseIcon sx={{ fontSize: 18 }} />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: 2.5, maxHeight: 400, overflowY: "auto" }}>
        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", py: 5 }}>
            <CircularProgress size={28} />
          </Box>
        ) : limitedPaymentHistory.length > 0 ? (
          <TableContainer sx={{ border: `1px solid ${alpha(theme.palette.divider, 0.08)}`, borderRadius: 2 }}>
            <Table size="small">
              <TableHead sx={{ bgcolor: alpha(theme.palette.primary.main, 0.04) }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700, fontSize: "0.72rem", py: 1.2, color: theme.palette.text.secondary }}>Date</TableCell>
                  <TableCell sx={{ fontWeight: 700, fontSize: "0.72rem", py: 1.2, color: theme.palette.text.secondary }}>Plan</TableCell>
                  <TableCell sx={{ fontWeight: 700, fontSize: "0.72rem", py: 1.2, color: theme.palette.text.secondary }}>Amount</TableCell>
                  <TableCell sx={{ fontWeight: 700, fontSize: "0.72rem", py: 1.2, color: theme.palette.text.secondary }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 700, fontSize: "0.72rem", py: 1.2, color: theme.palette.text.secondary }}>Coupon</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {limitedPaymentHistory.map((payment) => (
                  <TableRow 
                    key={payment._id}
                    sx={{ 
                      "&:hover": { bgcolor: alpha(theme.palette.primary.main, 0.015) },
                      transition: "background-color 0.2s ease" 
                    }}
                  >
                    <TableCell sx={{ fontSize: "0.7rem", py: 1 }}>
                      {moment(payment.createdAt).format("DD/MM/YYYY")}
                    </TableCell>
                    <TableCell sx={{ fontSize: "0.7rem", py: 1, fontWeight: 500 }}>
                      {payment.planId?.name || "N/A"}
                    </TableCell>
                    <TableCell sx={{ fontSize: "0.7rem", py: 1 }}>
                      <Box>
                        <span style={{ fontWeight: 600 }}>₹{payment.amount}</span>
                        {payment.discountAmount > 0 && (
                          <span style={{ color: theme.palette.success.main, marginLeft: 4, fontSize: "0.62rem", fontWeight: 600 }}>
                            (Saved ₹{payment.discountAmount})
                          </span>
                        )}
                      </Box>
                    </TableCell>
                    <TableCell sx={{ py: 1 }}>
                      <Chip 
                        label={payment.status} 
                        size="small" 
                        variant="soft"
                        sx={{ 
                          fontSize: "0.58rem", 
                          height: 18,
                          fontWeight: 700,
                          textTransform: "capitalize",
                          bgcolor: payment.status === "completed" 
                            ? alpha(theme.palette.success.main, 0.1) 
                            : payment.status === "failed"
                              ? alpha(theme.palette.error.main, 0.1)
                              : alpha(theme.palette.warning.main, 0.1),
                          color: payment.status === "completed"
                            ? theme.palette.success.main
                            : payment.status === "failed"
                              ? theme.palette.error.main
                              : theme.palette.warning.main
                        }} 
                      />
                    </TableCell>
                    <TableCell sx={{ fontSize: "0.7rem", py: 1 }}>
                      {payment.couponCode ? (
                        <Chip 
                          label={payment.couponCode} 
                          size="small" 
                          icon={<LocalOfferIcon sx={{ fontSize: 10, color: "inherit !important" }} />} 
                          sx={{ 
                            fontSize: "0.58rem", 
                            height: 18,
                            fontWeight: 600,
                            bgcolor: alpha(theme.palette.primary.main, 0.06),
                            color: theme.palette.primary.main
                          }} 
                        />
                      ) : "-"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Box sx={{ textAlign: "center", py: 4 }}>
            <ReceiptIcon sx={{ fontSize: 40, color: alpha(theme.palette.primary.main, 0.2), mb: 1.5 }} />
            <Typography variant="body2" color="text.secondary">No payment history found</Typography>
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ px: 2.5, py: 1.75, borderTop: `1px solid ${alpha(theme.palette.divider, 0.06)}` }}>
        <Button 
          onClick={onClose} 
          variant="contained" 
          size="small"
          sx={{ 
            borderRadius: 1.5,
            px: 3,
            fontSize: "0.75rem",
            bgcolor: theme.palette.primary.main,
          }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ─────────────────────────────────────────────────────────────
// Cancel Subscription Dialog
// ─────────────────────────────────────────────────────────────
const CancelSubscriptionDialog = ({ open, onClose, onConfirm, isCancelling, planName }) => {
  const theme = useTheme();
  const [reason, setReason] = useState("");

  const handleConfirm = () => { onConfirm(reason); setReason(""); };
  const handleClose = () => { setReason(""); onClose(); };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: 3, overflow: "hidden" } }}>
      <DialogTitle
        sx={{
          color: "text.primary",
          py: 2,
          px: 3,
          display: "flex",
          alignItems: "center",
          gap: 1.5,
        }}
      >
        <CancelIcon />
        <Typography variant="h6" fontWeight={600} sx={{ fontSize: "1rem" }}>Cancel Subscription</Typography>
      </DialogTitle>

      <DialogContent sx={{ p: 3 }}>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontSize: "0.85rem" }}>
          Are you sure you want to cancel <strong>{planName}</strong>? This action cannot be undone.
        </Typography>
        <TextField
          fullWidth
          label="Reason for cancellation (optional)"
          multiline
          rows={3}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          size="small"
          placeholder="Tell us why you're cancelling..."
          sx={{ mt: 1 }}
        />
      </DialogContent>

      <DialogActions sx={{ p: 3, pt: 0, gap: 1 }}>
        <Button onClick={handleClose} variant="outlined" sx={{ borderRadius: 2, flex: 1 }} disabled={isCancelling}>Keep Plan</Button>
        <Button
          onClick={handleConfirm}
          variant="contained"
          color="error"
          disabled={isCancelling}
          startIcon={isCancelling ? <CircularProgress size={14} color="inherit" /> : <CancelIcon sx={{ fontSize: 16 }} />}
          sx={{ borderRadius: 2, flex: 1 }}
        >
          {isCancelling ? "Cancelling..." : "Cancel Plan"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ─────────────────────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────────────────────
const PaymentPlans = () => {
  const theme = useTheme();
  const renderPlanDescription = (description, darkCard = false, points = []) => {
    const cleanPoints = Array.isArray(points) && points.length > 0
      ? points.map((p) => String(p).trim()).filter(Boolean)
      : null;
    if (!cleanPoints && !description) return null;
    const parts = cleanPoints || description.split(/\s*-\s+/).map((p) => p.trim()).filter(Boolean);
    if (parts.length <= 1) {
      return (
        <Typography
          variant="caption"
          sx={{
            fontSize: "0.74rem",
            mb: 1,
            display: "block",
            color: darkCard ? "#EDD3FA" : "text.secondary",
          }}
        >
          {description}
        </Typography>
      );
    }
    return (
      <Box sx={{ mb: 1, textAlign: "left", width: "100%" }}>
        {parts.map((part, idx) => (
          <Box key={idx} sx={{ display: "flex", alignItems: "flex-start", gap: 0.75, mb: 0.5 }}>
            <CheckIcon
              sx={{
                color: darkCard ? "#CEA72C" : theme.palette.success.main,
                fontSize: 14,
                mt: 0.2,
                flexShrink: 0,
              }}
            />
            <Typography
              variant="caption"
              sx={{
                fontSize: "0.74rem",
                lineHeight: 1.4,
                color: darkCard ? "rgba(255, 255, 255, 0.9)" : "text.secondary",
              }}
            >
              {part}
            </Typography>
          </Box>
        ))}
      </Box>
    );
  };
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const { plansList, loading: plansLoading, userCustomPlan, isCancelling, basePrice } = useSelector((state) => state.plan || {});

  const {
    orderLoading,
    orderError,
    orderData,
    verificationLoading,
    verificationError,
    verificationData,
    historyLoading,
    paymentHistory,
    paymentStats,
    revenueSummary,
    revenueLoading,
    paymentDetails,
    paymentDetailsLoading,
    addOnOrderLoading,
    addOnOrderData,
    addOnVerificationLoading,
    addOnVerificationData,
    paymentStatus,
    allPaymentHistory,
    allPaymentHistoryLoading,
    totalCompletedAmount,
    numberOfPaidUsers,
    averageRevenue,
    currentPage,
    totalPages,
    totalItems,
  } = useSelector((state) => state.payment || {});

  const userData = useSelector((state) => state.user?.userInfo || {});
  const isAuthenticated = useSelector((state) => state.auth?.isAuthenticated || false);
  const authUser = useSelector((state) => state.auth?.user || {});

  // ✅ subscription data from API (checkUserSubscription)
  const subscriptionInfo = useSelector((state) => state.user?.subscription || {});

  // ✅ Derive expiry status ONLY from the API response
  // subscriptionInfo.expired === true  → no active subscription (all cards disabled)
  // subscriptionInfo.expired === false → active subscription
  const isSubscriptionExpired = subscriptionInfo?.expired !== false; // treat undefined/null as expired too
  const hasActiveSubscription = subscriptionInfo?.hasSubscription === true && !isSubscriptionExpired;
  const subscriptionExpiry = subscriptionInfo?.expiresAt || null;

  const [paymentSuccess, setPaymentSuccess] = useState(null);
  const [currentPlanDetails, setCurrentPlanDetails] = useState(null);
  const [processingPlanId, setProcessingPlanId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showFirstRenderLoader, setShowFirstRenderLoader] = useState(true);
  const [historyDialogOpen, setHistoryDialogOpen] = useState(false);
  const [subscriptionCheckLoading, setSubscriptionCheckLoading] = useState(false);

  // Coupon popup states
  const [couponPopupOpen, setCouponPopupOpen] = useState(false);
  const [selectedPlanForCoupon, setSelectedPlanForCoupon] = useState(null);
  const [appliedCouponData, setAppliedCouponData] = useState(null);

  // Custom plan states
  const [customPlanPopupOpen, setCustomPlanPopupOpen] = useState(false);
  const [customPlanData, setCustomPlanData] = useState({ minUsers: "", maxUsers: "", durationValue: "", durationUnit: "months", status: "active" });
  const [customPlanErrors, setCustomPlanErrors] = useState({});
  const [isCreatingCustomPlan, setIsCreatingCustomPlan] = useState(false);
  const [isEditingCustomPlan, setIsEditingCustomPlan] = useState(false);
  const [editingPlanId, setEditingPlanId] = useState(null);
  const [fetchingCustomPlan, setFetchingCustomPlan] = useState(false);
  const [basePriceWarningOpen, setBasePriceWarningOpen] = useState(false);
  const [basePriceWarningMessage, setBasePriceWarningMessage] = useState("");

  // Cancel dialog state
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [planToCancel, setPlanToCancel] = useState(null);

  const customPlanId = userCustomPlan?._id ? String(userCustomPlan._id) : null;
  const currentPlanId = currentPlanDetails?.planId
    ? String(currentPlanDetails.planId?._id || currentPlanDetails.planId)
    : userData?.currentPaymentId?.planId
    ? String(userData.currentPaymentId.planId?._id || userData.currentPaymentId.planId)
    : null;

  // Check if custom plan matches current or previous plan
  const isCustomPlanMatched = Boolean(
    customPlanId && (
      (currentPlanId && currentPlanId === customPlanId) ||
      (currentPlanDetails?.name && userCustomPlan?.name && currentPlanDetails.name.toLowerCase() === userCustomPlan.name.toLowerCase()) ||
      (userData?.currentPaymentId?.name && userCustomPlan?.name && userData.currentPaymentId.name.toLowerCase() === userCustomPlan.name.toLowerCase()) ||
      (currentPlanDetails?.name?.toLowerCase().includes("custom")) ||
      (userData?.currentPaymentId?.name?.toLowerCase().includes("custom")) ||
      paymentHistory?.some(p => {
        const pId = String(p.planId?._id || p.planId || "");
        const pName = (p.planName || p.planId?.name || "").toLowerCase();
        return (pId && pId === customPlanId) || (pName && userCustomPlan?.name && pName === userCustomPlan.name.toLowerCase());
      }) ||
      (Boolean(userData?.currentPaymentId) && !plansList?.some(p => String(p._id) === currentPlanId))
    )
  );

  const isCustomPlanPurchased = isCustomPlanMatched;
  const isCustomPlanActive = isCustomPlanMatched && !isSubscriptionExpired;
  const isCustomPlanPrevious = isCustomPlanMatched && isSubscriptionExpired;

  const isSubAdmin = Number(authUser?.role_id) === 3;
  const effectiveAdminId = isSubAdmin
    ? typeof authUser?.adminId === "object"
      ? authUser?.adminId?._id || authUser?.adminId?.id
      : authUser?.adminId
    : authUser?._id || authUser?.id;

  // ─── Fetch plans ───────────────────────────────────────────
  useEffect(() => {
    const fetchInitialData = async () => {
      setLoading(true);
      try {
        await dispatch(getAllPlans()).unwrap();
      } catch (error) {
        toast.error("Failed to load plans");
      } finally {
        setTimeout(() => {
          setLoading(false);
          setShowFirstRenderLoader(false);
        }, 1000);
      }
    };
    fetchInitialData();
  }, [dispatch]);

  // ─── ✅ Check subscription status via API on mount ──────────
  useEffect(() => {
    const checkSubscription = async () => {
      if (!isAuthenticated) return;
      setSubscriptionCheckLoading(true);
      try {
        // Get adminId from token stored in localStorage
        const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
        const adminId = effectiveAdminId || storedUser?._id || storedUser?.id || null;
        await dispatch(checkUserSubscription(adminId)).unwrap();
      } catch (error) {
        console.error("Subscription check failed:", error);
      } finally {
        setSubscriptionCheckLoading(false);
      }
    };
    checkSubscription();
  }, [dispatch, isAuthenticated, effectiveAdminId]);

  // ─── Fetch user custom plan ────────────────────────────────
  useEffect(() => {
    const fetchUserCustomPlan = async () => {
      if (isAuthenticated) {
        setFetchingCustomPlan(true);
        try {
          await dispatch(getUserCustomPlan()).unwrap();
        } catch (error) {
          // no custom plan
        } finally {
          setFetchingCustomPlan(false);
        }
      }
    };
    fetchUserCustomPlan();
  }, [dispatch, isAuthenticated]);

  // ─── Fetch user data ───────────────────────────────────────
  useEffect(() => {
    if (effectiveAdminId) dispatch(getUserById(effectiveAdminId));
  }, [dispatch, effectiveAdminId]);

  // ─── Fetch payment history ─────────────────────────────────
  useEffect(() => {
    if (isAuthenticated && effectiveAdminId) {
      dispatch(getPaymentHistory({ adminId: effectiveAdminId, page: 1, limit: 10 }));
    }
  }, [dispatch, isAuthenticated, effectiveAdminId]);

  useEffect(() => {
    if (isAuthenticated && authUser?.role === "superadmin") {
      dispatch(getAllPaymentHistory({ page: 1, limit: 10 }));
    }
  }, [dispatch, isAuthenticated, authUser?.role]);

  useEffect(() => {
    if (isAuthenticated && authUser?.role === "superadmin") {
      dispatch(getRevenueSummary());
    }
  }, [dispatch, isAuthenticated, authUser?.role]);

  // ─── Set currentPlanDetails from userData ─────────────────
  useEffect(() => {
    if (userData?.currentPaymentId) {
      setCurrentPlanDetails({
        _id: userData.currentPaymentId._id,
        planId: userData.currentPaymentId.planId,
        maxUser: userData.currentPaymentId.maxUser,
        minUser: userData.currentPaymentId.minUser,
        description: userData.currentPaymentId.description,
        name: userData.currentPaymentId.name,
      });
    } else {
      setCurrentPlanDetails(null);
    }
  }, [userData]);

  // ─── Handle verification success ──────────────────────────
  useEffect(() => {
    if (verificationData?.success) {
      const successMessage = verificationData.data?.couponCode
        ? `Payment successful! You saved ₹${verificationData.data.discountAmount} with coupon!`
        : "Payment successful! Your subscription has been activated.";
      setPaymentSuccess(successMessage);
      toast.success(successMessage);
      if (effectiveAdminId) {
        dispatch(getUserById(effectiveAdminId));
        dispatch(getPaymentHistory({ adminId: effectiveAdminId }));
        // ✅ Re-check subscription after successful payment
        dispatch(checkUserSubscription(effectiveAdminId));
      }
      setTimeout(() => {
        dispatch(clearVerificationData());
        dispatch(setPaymentStatus("idle"));
      }, 5000);
    }
  }, [verificationData, dispatch, effectiveAdminId]);

  useEffect(() => {
    if (addOnVerificationData?.success) {
      const successMessage = addOnVerificationData.data?.addOnDetails?.addOnCouponCode
        ? `Add-on payment successful! You saved ₹${addOnVerificationData.data.addOnDetails.addOnDiscountAmount} with coupon!`
        : "Add-on payment successful! Your plan has been upgraded.";
      setPaymentSuccess(successMessage);
      toast.success(successMessage);
      if (effectiveAdminId) {
        dispatch(getUserById(effectiveAdminId));
        dispatch(getPaymentHistory({ adminId: effectiveAdminId }));
        dispatch(checkUserSubscription(effectiveAdminId));
      }
      setTimeout(() => {
        dispatch(clearVerificationData());
        dispatch(setPaymentStatus("idle"));
      }, 5000);
    }
  }, [addOnVerificationData, dispatch, effectiveAdminId]);

  useEffect(() => {
    if (orderError) {
      toast.error(orderError?.message || "Failed to create order");
      dispatch(setPaymentStatus("failed"));
    }
    if (verificationError) {
      toast.error(verificationError?.message || "Payment verification failed");
      dispatch(setPaymentStatus("failed"));
    }
  }, [orderError, verificationError, dispatch]);

  // ─── Plan filters ──────────────────────────────────────────
  const subscriptionPlans = plansList?.filter((plan) => !plan.name?.includes("Add on Plan") && plan.status === "active" && plan.name !== "Customize Plan") || [];
  const addOnPlans = plansList?.filter((plan) => plan.name?.includes("Add on Plan") && plan.status === "active") || [];

  // ─── Handle pending plan from registration/pricing flow ───
  useEffect(() => {
    if (!loading && subscriptionPlans.length > 0) {
      let pendingPlanData = location.state?.selectedPlan || authUser?.selectedPlan;
      if (!pendingPlanData) {
        const stored = sessionStorage.getItem("selectedPlan");
        if (stored) {
          try { pendingPlanData = JSON.parse(stored); } catch (e) { pendingPlanData = null; }
        }
      }
      if (pendingPlanData) {
        if (pendingPlanData.isCustom || pendingPlanData.id === "custom") {
          setTimeout(() => {
            sessionStorage.removeItem("selectedPlan");
            sessionStorage.removeItem("fromPricing");
            if (location.state?.selectedPlan) {
              navigate(location.pathname, { replace: true, state: {} });
            }
            handleOpenCreateCustomPlan();
            toast.info("Configure your custom plan configuration!", { icon: "⚙️" });
          }, 500);
        } else {
          const matchedPlan = subscriptionPlans.find((p) => p._id === pendingPlanData._id || p.name === pendingPlanData.name);
          if (matchedPlan) {
            setTimeout(() => {
              setSelectedPlanForCoupon(matchedPlan);
              setCouponPopupOpen(true);
              sessionStorage.removeItem("selectedPlan");
              sessionStorage.removeItem("fromPricing");
              if (location.state?.selectedPlan) {
                navigate(location.pathname, { replace: true, state: {} });
              }
              toast.info(`Ready to complete your purchase of the ${matchedPlan.name} plan!`, { icon: "💳" });
            }, 500);
          }
        }
      }
    }
  }, [plansLoading, plansList, userCustomPlan, loading, location, authUser, navigate]);

  // ─── Custom plan handlers ──────────────────────────────────
  const handleCreateCustomPlan = async (e) => {
    e?.preventDefault();
    const errors = {};
    if (!customPlanData.minUsers) errors.minUsers = "Min users is required";
    if (!customPlanData.maxUsers) errors.maxUsers = "Max users is required";
    if (!customPlanData.durationValue) errors.durationValue = "Duration is required";
    if (customPlanData.minUsers && customPlanData.maxUsers && parseInt(customPlanData.minUsers) > parseInt(customPlanData.maxUsers)) {
      errors.maxUsers = "Max users must be greater than min users";
    }
    if (Object.keys(errors).length > 0) { setCustomPlanErrors(errors); return; }
    setCustomPlanErrors({});
    setIsCreatingCustomPlan(true);
    try {
      const payload = {
        minUsers: parseInt(customPlanData.minUsers),
        maxUsers: parseInt(customPlanData.maxUsers),
        durationValue: parseInt(customPlanData.durationValue),
        durationUnit: customPlanData.durationUnit || "months",
        status: customPlanData.status || "active",
      };
      if (isEditingCustomPlan && editingPlanId) {
        await dispatch(updateCustomPlan({ planId: editingPlanId, data: payload })).unwrap();
      } else {
        await dispatch(createCustomPlan(payload)).unwrap();
      }
      setCustomPlanPopupOpen(false);
      resetCustomPlanForm();
      dispatch(getAllPlans());
      await dispatch(getUserCustomPlan()).unwrap();
    } catch (error) {
      if (error?.existingPlanId) {
        toast.error("You already have a custom plan. Only one custom plan per user is allowed.");
      } else {
        toast.error(error?.message || "Failed to process custom plan");
      }
    } finally {
      setIsCreatingCustomPlan(false);
    }
  };

  const handleOpenCreateCustomPlan = async () => {
    try {
      let currentBasePrice = basePrice;
      if (currentBasePrice === null || currentBasePrice === undefined) {
        const priceData = await dispatch(getPriceHistory()).unwrap();
        currentBasePrice = priceData?.currentPrice;
      }
      if (currentBasePrice === null || currentBasePrice === undefined) {
        setBasePriceWarningMessage("Super admin has not created the base plan yet. Please create it first or contact the admin.");
        setBasePriceWarningOpen(true);
        return;
      }
      setEditingPlanId(null);
      setIsEditingCustomPlan(false);
      resetCustomPlanForm();
      setCustomPlanPopupOpen(true);
      setCustomPlanErrors({});
    } catch (error) {
      const apiMessage = error?.message || error?.data?.message || "Super admin has not created the base plan yet. Please create it first or contact the admin.";
      const warningMessage = apiMessage.toLowerCase().includes("no price configuration found")
        ? "Super admin has not created the base plan yet. Please create it first or contact the admin."
        : apiMessage;
      setBasePriceWarningMessage(warningMessage);
      setBasePriceWarningOpen(true);
    }
  };

  const handleOpenEditCustomPlan = () => {
    if (userCustomPlan) {
      setEditingPlanId(userCustomPlan._id);
      setIsEditingCustomPlan(true);
      setCustomPlanData({
        minUsers: (userCustomPlan.minUsers || 1).toString(),
        maxUsers: (userCustomPlan.maxUsers || "").toString(),
        durationValue: (userCustomPlan.durationValue || "").toString(),
        durationUnit: userCustomPlan.durationUnit || "months",
        status: userCustomPlan.status || "active",
      });
      setCustomPlanPopupOpen(true);
      setCustomPlanErrors({});
    }
  };

  const handleCloseCustomPlanPopup = () => {
    setCustomPlanPopupOpen(false);
    resetCustomPlanForm();
    setCustomPlanErrors({});
  };

  const resetCustomPlanForm = () => {
    setCustomPlanData({ minUsers: "1", maxUsers: "", durationValue: "", durationUnit: "months", status: "active" });
  };

  const handlePurchaseCustomPlan = () => {
    if (userCustomPlan) {
      if (hasActiveSubscription) {
        toast.warning("You already have an active subscription. You can only purchase add-on plans.");
        return;
      }
      setSelectedPlanForCoupon(userCustomPlan);
      setCouponPopupOpen(true);
    }
  };

  // ─── Cancel subscription ───────────────────────────────────
  const handleOpenCancelDialog = (plan, planName) => {
    setPlanToCancel({ plan, planName });
    setCancelDialogOpen(true);
  };

  const handleConfirmCancel = async (reason) => {
    try {
      await dispatch(cancelSubscription({ cancellationReason: reason })).unwrap();
      toast.success("Subscription cancelled successfully");
      setCancelDialogOpen(false);
      setPlanToCancel(null);
      if (effectiveAdminId) {
        dispatch(getUserById(effectiveAdminId));
        dispatch(getPaymentHistory({ adminId: effectiveAdminId }));
        // ✅ Re-check subscription after cancel
        dispatch(checkUserSubscription(effectiveAdminId));
      }
    } catch (error) {
      toast.error(error?.message || "Failed to cancel subscription");
    }
  };

  // ─── Payment handlers ──────────────────────────────────────
  const handleSubscriptionPayment = async (planId, couponCode = null) => {
    setProcessingPlanId(planId);
    if (hasActiveSubscription) {
      toast.warning("You already have an active subscription. You can only purchase add-on plans.");
      setProcessingPlanId(null);
      return;
    }
    try {
      dispatch(clearPaymentState());
      setPaymentSuccess(null);
      if (!isAuthenticated || !authUser) {
        toast.error("User not authenticated. Please login again.");
        setProcessingPlanId(null);
        return;
      }
      const adminId = effectiveAdminId || authUser._id || authUser.id || userData?._id;
      if (!adminId) {
        toast.error("User ID not found. Please login again.");
        setProcessingPlanId(null);
        return;
      }
      if (!window.Razorpay) {
        toast.error("Payment gateway not loaded. Please refresh the page and try again.");
        setProcessingPlanId(null);
        return;
      }
      const orderResult = await dispatch(createPaymentOrder({ adminId, planId, couponCode }));
      if (createPaymentOrder.rejected.match(orderResult)) {
        toast.error(orderResult.payload?.message || "Failed to create order");
        setProcessingPlanId(null);
        return;
      }
      const orderData = orderResult.payload?.data;
      if (!couponCode) {
        toast.info(`Proceeding with amount: ₹${orderData.originalAmount || selectedPlanForCoupon?.price || 0}`);
      } else if (orderData.discountApplied) {
        toast.success(`Coupon applied! You saved ₹${orderData.discountAmount}`);
      }
      const options = {
        key: RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "Team Trackify",
        description: couponCode
          ? `Payment for ${selectedPlanForCoupon?.name || "Subscription"} (Saved: ₹${orderData.discountAmount})`
          : `Payment for ${selectedPlanForCoupon?.name || "Subscription"}`,
        order_id: orderData.orderId,
        handler: async function (response) {
          try {
            await dispatch(verifyPayment({
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
              paymentId: orderData.paymentId,
            }));
          } catch (verifyError) {
            toast.error("Payment verification failed. Please contact support.");
          } finally {
            setProcessingPlanId(null);
          }
        },
        prefill: {
          name: authUser.name || userData?.name || "",
          email: authUser.email || userData?.email || "",
          contact: authUser.phone || userData?.phone || "",
        },
        theme: { color: theme.palette.primary.main },
        modal: {
          ondismiss: async function () {
            setProcessingPlanId(null);
            dispatch(setPaymentStatus("idle"));
            try {
              await dispatch(updatePaymentStatus({ razorpayOrderId: orderData.orderId, status: "cancelled", failureReason: "User closed the payment window" })).unwrap();
              toast.info("Payment cancelled");
              if (effectiveAdminId) dispatch(getPaymentHistory({ adminId: effectiveAdminId }));
            } catch (error) {
              console.error("Failed to update payment status:", error);
            }
            dispatch(clearOrderData());
          },
        },
      };
      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", async function (response) {
        try {
          await dispatch(updatePaymentStatus({ razorpayOrderId: orderData.orderId, status: "failed", failureReason: response.error?.description || "Payment failed" })).unwrap();
          toast.error(response.error?.description || "Payment failed. Please try again.");
          if (effectiveAdminId) dispatch(getPaymentHistory({ adminId: effectiveAdminId }));
        } catch (error) {
          toast.error("Payment failed. Please try again.");
        } finally {
          setProcessingPlanId(null);
          dispatch(setPaymentStatus("failed"));
          dispatch(clearOrderData());
        }
      });
      rzp.open();
    } catch (error) {
      toast.error("Payment failed: " + error.message);
      setProcessingPlanId(null);
      dispatch(setPaymentStatus("failed"));
    }
  };

  const handleUpgradePlan = async (addOnPlanId, couponCode = null) => {
    setProcessingPlanId(addOnPlanId);
    try {
      if (!authUser) {
        toast.error("User not authenticated. Please login.");
        setProcessingPlanId(null);
        return;
      }
      if (!hasActiveSubscription || !currentPlanDetails) {
        toast.warning("You need an active subscription to purchase add-on plans.");
        setProcessingPlanId(null);
        return;
      }
      const adminId = effectiveAdminId || authUser._id || authUser.id || userData?._id;
      dispatch(clearPaymentState());
      setPaymentSuccess(null);
      const orderResult = await dispatch(createAddOnOrder({ adminId, addOnPlanId, paymentId: currentPlanDetails._id, couponCode }));
      if (createAddOnOrder.rejected.match(orderResult)) {
        toast.error(orderResult.payload?.message || "Failed to create order");
        setProcessingPlanId(null);
        return;
      }
      const orderData = orderResult.payload?.data;
      if (!couponCode) {
        toast.info(`Proceeding with amount: ₹${orderData.originalAmount / 100 || selectedPlanForCoupon?.price || 0}`);
      } else if (orderData.discountApplied) {
        toast.success(`Coupon applied! You saved ₹${orderData.discountAmount / 100}`);
      }
      let paymentCompleted = false;
      const razorpayOptions = {
        key: RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "Team Trackify",
        description: couponCode ? `Payment for Add-on Plan (Saved: ₹${orderData.discountAmount / 100})` : `Payment for Add-on Plan`,
        order_id: orderData.orderId,
        handler: async (response) => {
          paymentCompleted = true;
          try {
            await dispatch(verifyAddOnPayment({
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
              paymentId: orderData.paymentId,
            }));
          } catch (error) {
            toast.error("Payment verification failed");
          } finally {
            setProcessingPlanId(null);
          }
        },
        prefill: {
          name: authUser.name || userData?.name || "",
          email: authUser.email || userData?.email || "",
          contact: authUser.phone || userData?.phone || "",
        },
        theme: { color: theme.palette.primary.main },
        modal: {
          ondismiss: async function () {
            if (!paymentCompleted) {
              setProcessingPlanId(null);
              dispatch(setPaymentStatus("idle"));
              try {
                await dispatch(updatePaymentStatus({ razorpayOrderId: orderData.orderId, status: "cancelled", failureReason: "User closed the payment window" })).unwrap();
                toast.info("Payment cancelled");
                if (effectiveAdminId) dispatch(getPaymentHistory({ adminId: effectiveAdminId }));
              } catch (error) {
                console.error("Failed to update payment status:", error);
              }
              dispatch(clearOrderData());
            }
          },
        },
      };
      const razorpayInstance = new window.Razorpay(razorpayOptions);
      razorpayInstance.on("payment.failed", async function (response) {
        paymentCompleted = false;
        try {
          await dispatch(updatePaymentStatus({ razorpayOrderId: orderData.orderId, status: "failed", failureReason: response.error?.description || "Payment failed" })).unwrap();
          toast.error(response.error?.description || "Payment failed. Please try again.");
          if (effectiveAdminId) dispatch(getPaymentHistory({ adminId: effectiveAdminId }));
        } catch (error) {
          toast.error("Payment failed. Please try again.");
        } finally {
          setProcessingPlanId(null);
          dispatch(setPaymentStatus("failed"));
          dispatch(clearOrderData());
        }
      });
      razorpayInstance.open();
    } catch (error) {
      toast.error("An error occurred while upgrading your plan.");
      setProcessingPlanId(null);
      dispatch(setPaymentStatus("failed"));
    }
  };

  const handleOpenCouponModal = (plan, isAddOn = false) => {
    const isAddOnPlan = isAddOn || addOnPlans.some(p => p._id === plan._id) || plan?.name?.toLowerCase().includes("add-on") || plan?.name?.toLowerCase().includes("add on");
    setSelectedPlanForCoupon({ ...plan, isAddOn: isAddOnPlan });
    setCouponPopupOpen(true);
  };

  const handleApplyCoupon = (couponData) => {
    const isAddOn = selectedPlanForCoupon?.isAddOn || 
                    addOnPlans.some(p => p._id === selectedPlanForCoupon?._id) || 
                    selectedPlanForCoupon?.name?.toLowerCase().includes("add-on") || 
                    selectedPlanForCoupon?.name?.toLowerCase().includes("add on");

    if (couponData === null) {
      if (isAddOn) {
        handleUpgradePlan(selectedPlanForCoupon._id, null);
      } else {
        handleSubscriptionPayment(selectedPlanForCoupon._id, null);
      }
      setAppliedCouponData(null);
    } else {
      setAppliedCouponData(couponData);
      if (isAddOn) {
        handleUpgradePlan(selectedPlanForCoupon._id, couponData.code);
      } else {
        handleSubscriptionPayment(selectedPlanForCoupon._id, couponData.code);
      }
    }
  };

  // ─────────────────────────────────────────────────────────────
  // ✅ renderPlanCard — uses isSubscriptionExpired from API
  // ─────────────────────────────────────────────────────────────
  const renderPlanCard = (plan, index, isAddOn = false) => {
    const isCurrentPlan = currentPlanDetails?.planId === plan._id;

    // ✅ A plan is truly active only when:
    //    - it matches the user's current plan AND
    //    - subscription is NOT expired (from API)
    const isActivePlan = isCurrentPlan && !isSubscriptionExpired;

    // ✅ If subscription is expired → treat as no active subscription at all
    //    Add-on disabled when: no active subscription OR subscription expired
    //    Other plans disabled when: has ACTIVE subscription (not expired) AND not the current plan
    const isDisabled = isAddOn
      ? !hasActiveSubscription  // add-ons only work with an active (non-expired) subscription
      : hasActiveSubscription && !isCurrentPlan; // other plans disabled only when user has active sub

    const isRecommended = Boolean(plan.isRecommended) && !isAddOn;
    const hasCouponApplied = appliedCouponData && selectedPlanForCoupon?._id === plan._id;

    return (
      <Grid item xs={12} md={6} lg={4} key={plan._id} sx={{ display: "flex" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          style={{ width: "100%", height: "100%" }}
        >
          <Card elevation={0} sx={{
              position: "relative",
              overflow: "hidden",
              borderRadius: 3,
              bgcolor: "#534360",
              border: "1px solid",
              borderColor: isActivePlan
                ? "#10b981"
                : isRecommended
                  ? "#CEA72C"
                  : "rgba(206, 167, 44, 0.45)",
              boxShadow: "0 14px 32px rgba(26, 22, 29, 0.14)",
              transition: "all 0.3s ease",
              // ✅ Disabled (greyed out) when subscription expired or plan not applicable
              opacity: isDisabled ? 0.72 : 1,
              cursor: isDisabled ? "not-allowed" : "pointer",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              "&:hover": !isDisabled
                ? {
                    transform: "translateY(-4px)",
                    boxShadow: "0 18px 36px -10px rgba(83, 67, 96, 0.45)",
                    borderColor: "#CEA72C",
                  }
                : {},
            }}
          >
            {isCurrentPlan && isSubscriptionExpired && (
              <Box
                sx={{
                  position: "absolute",
                  top: 18,
                  right: -36,
                  zIndex: 10,
                  background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
                  color: "#ffffff",
                  fontWeight: 700,
                  fontSize: "0.55rem",
                  py: 0.5,
                  px: 1,
                  transform: "rotate(45deg)",
                  boxShadow: "0 2px 8px rgba(220, 38, 38, 0.4)",
                  textTransform: "uppercase",
                  letterSpacing: "0.6px",
                  width: "140px",
                  textAlign: "center",
                  pointerEvents: "none",
                }}
              >
                PREVIOUS PLAN
              </Box>
            )}

            {isActivePlan && (
              <Box
                sx={{
                  position: "absolute",
                  top: 18,
                  right: -36,
                  zIndex: 10,
                  background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                  color: "#ffffff",
                  fontWeight: 700,
                  fontSize: "0.6rem",
                  py: 0.5,
                  px: 1,
                  transform: "rotate(45deg)",
                  boxShadow: "0 2px 8px rgba(16, 185, 129, 0.4)",
                  textTransform: "uppercase",
                  letterSpacing: "0.6px",
                  width: "140px",
                  textAlign: "center",
                  pointerEvents: "none",
                }}
              >
                ACTIVE
              </Box>
            )}

            {isRecommended && !isActivePlan && !(isCurrentPlan && isSubscriptionExpired) && (
              <Box
                sx={{
                  position: "absolute",
                  top: 18,
                  right: -36,
                  zIndex: 10,
                  background: "linear-gradient(135deg, #CEA72C 0%, #a88416 100%)",
                  color: "#1A161D",
                  fontWeight: 800,
                  fontSize: "0.52rem",
                  py: 0.5,
                  px: 1,
                  transform: "rotate(45deg)",
                  boxShadow: "0 2px 8px rgba(206, 167, 44, 0.45)",
                  textTransform: "uppercase",
                  letterSpacing: "0.6px",
                  width: "140px",
                  textAlign: "center",
                  pointerEvents: "none",
                }}
              >
                RECOMMENDED
              </Box>
            )}

            <CardContent sx={{ p: 2.5, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5, pr: (isActivePlan || (isCurrentPlan && isSubscriptionExpired) || isRecommended) ? 6 : 0 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                  <Avatar sx={{ bgcolor: "rgba(206, 167, 44, 0.16)", color: "#CEA72C", width: 32, height: 32 }}>
                    {isAddOn ? <AddIcon sx={{ fontSize: 18 }} /> : <CreditCardIcon sx={{ fontSize: 18 }} />}
                  </Avatar>
                  <Box>
                    <Typography fontWeight={700} sx={{ color: "#FFFFFF", fontSize: "0.98rem", lineHeight: 1.2 }}>
                      {plan.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: "#EDD3FA", fontWeight: 500, fontSize: "0.68rem" }}>
                      {isAddOn ? "Add-on Plan" : `Plan #${index + 1}`}
                    </Typography>
                  </Box>
                </Box>
                <Chip
                  label={plan.duration}
                  size="small"
                  sx={{
                    bgcolor: "rgba(255, 255, 255, 0.12)",
                    color: "#FFFFFF",
                    fontWeight: 600,
                    fontSize: "0.65rem",
                    height: 22,
                  }}
                />
              </Box>

              <Box sx={{ mb: 1.5, position: "relative" }}>
                {hasCouponApplied && (
                  <Chip
                    label={`Coupon applied: -₹${appliedCouponData.discountAmount}`}
                    size="small"
                    icon={<LocalOfferIcon sx={{ fontSize: 11 }} />}
                    onDelete={() => setAppliedCouponData(null)}
                    sx={{
                      position: "absolute",
                      top: -22,
                      right: 0,
                      bgcolor: alpha("#22c55e", 0.16),
                      color: "#4ade80",
                      fontSize: "0.58rem",
                      height: 20,
                      "& .MuiChip-deleteIcon": { color: "#4ade80", fontSize: 13 },
                    }}
                  />
                )}
                
                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.8 }}>
                  <Typography
                    fontWeight={800}
                    sx={{
                      color: hasCouponApplied ? "rgba(237, 211, 250, 0.55)" : "#CEA72C",
                      textDecoration: hasCouponApplied ? "line-through" : "none",
                      fontSize: hasCouponApplied ? "1.2rem" : "1.85rem",
                      lineHeight: 1
                    }}
                  >
                    ₹{plan.price}
                  </Typography>
                  {hasCouponApplied && (
                    <Typography fontWeight={800} sx={{ color: "#4ade80", fontSize: "1.85rem", lineHeight: 1 }}>
                      ₹{appliedCouponData.finalAmount}
                    </Typography>
                  )}
                  <Typography variant="caption" fontWeight={500} sx={{ color: "#EDD3FA", fontSize: "0.75rem" }}>
                    / {plan.duration}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 0.8, mb: 1.5, p: 1, bgcolor: "rgba(255, 255, 255, 0.08)", border: "1px solid rgba(255, 255, 255, 0.1)", borderRadius: 1.5 }}>
                <PeopleIcon sx={{ color: "#CEA72C", fontSize: 16 }} />
                <Typography variant="caption" sx={{ color: "#EDD3FA", fontSize: "0.75rem" }}>
                  Up to <Box component="span" fontWeight={700} color="#FFFFFF">{plan.maxUsers}</Box> users allowed
                </Typography>
              </Box>

              <Divider sx={{ mb: 1.5, borderColor: "rgba(255, 255, 255, 0.14)" }} />

              <Box sx={{ flexGrow: 1 }}>
                <Typography fontWeight={700} sx={{ color: "#FFFFFF", mb: 0.8, fontSize: "0.75rem" }}>
                  What's included:
                </Typography>
                {renderPlanDescription(plan.description, true, plan.points)}
              </Box>

              {/* Active / Expired badge */}
              {isActivePlan && (
                <Box sx={{ mt: 1.5, p: 0.75, bgcolor: "rgba(16, 185, 129, 0.16)", border: "1px solid rgba(16, 185, 129, 0.35)", borderRadius: 1.2, textAlign: "center" }}>
                  <Typography variant="caption" sx={{ color: "#6ee7b7", fontWeight: 600, fontSize: "0.68rem" }}>
                    ✓ Active Subscription
                  </Typography>
                </Box>
              )}

              {isCurrentPlan && isSubscriptionExpired && (
                <Box sx={{ mt: 1.5, p: 0.75, bgcolor: "rgba(206, 167, 44, 0.16)", border: "1px solid rgba(206, 167, 44, 0.4)", borderRadius: 1.2, textAlign: "center" }}>
                  <Typography variant="caption" sx={{ color: "#CEA72C", fontWeight: 600, fontSize: "0.68rem" }}>
                    ⚠ Subscription Expired — Please renew
                  </Typography>
                </Box>
              )}
            </CardContent>

            <CardActions sx={{ p: 2.5, pt: 0 }}>
              {isActivePlan ? (
                <Box sx={{ display: "flex", gap: 0.8, width: "100%" }}>
                  <Button
                    fullWidth
                    variant="contained"
                    disabled
                    startIcon={<CheckCircleIcon sx={{ fontSize: 14 }} />}
                    size="small"
                    sx={{
                      py: 0.85,
                      borderRadius: "999px",
                      bgcolor: "rgba(255, 255, 255, 0.16)",
                      color: "#FFFFFF",
                      fontWeight: 700,
                      fontSize: "0.72rem",
                      "&.Mui-disabled": { bgcolor: "rgba(255, 255, 255, 0.16)", color: "#FFFFFF" },
                    }}
                  >
                    Active Plan
                  </Button>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => handleOpenCancelDialog(plan, plan.name)}
                    disabled={isCancelling}
                    startIcon={<CancelIcon sx={{ fontSize: 13 }} />}
                    sx={{
                      py: 0.85,
                      borderRadius: "999px",
                      borderColor: "rgba(248, 113, 113, 0.65)",
                      color: "#FCA5A5",
                      fontWeight: 600,
                      fontSize: "0.68rem",
                      minWidth: "auto",
                      px: 1.5,
                      "&:hover": {
                        borderColor: "#f87171",
                        bgcolor: "rgba(239, 68, 68, 0.15)",
                      },
                    }}
                  >
                    Cancel
                  </Button>
                </Box>
              ) : isCurrentPlan && isSubscriptionExpired ? (
                <Button
                  fullWidth
                  variant="contained"
                  onClick={() => handleOpenCouponModal(plan, false)}
                  disabled={processingPlanId === plan._id}
                  startIcon={processingPlanId === plan._id ? <CircularProgress size={13} color="inherit" /> : <CreditCardIcon sx={{ fontSize: 15 }} />}
                  size="small"
                  sx={{
                    py: 0.9,
                    borderRadius: "999px",
                    bgcolor: "#CEA72C",
                    color: "#1A161D",
                    fontWeight: 700,
                    fontSize: "0.74rem",
                    "&:hover": { bgcolor: "#dfb93b" },
                  }}
                >
                  Renew Plan
                </Button>
              ) : isAddOn ? (
                <Button
                  fullWidth
                  variant="contained"
                  onClick={() => handleOpenCouponModal(plan, true)}
                  disabled={isDisabled || processingPlanId === plan._id}
                  startIcon={processingPlanId === plan._id ? <CircularProgress size={13} color="inherit" /> : <AddIcon sx={{ fontSize: 15 }} />}
                  size="small"
                  sx={{
                    py: 0.9,
                    borderRadius: "999px",
                    bgcolor: "#CEA72C",
                    color: "#1A161D",
                    fontWeight: 700,
                    fontSize: "0.74rem",
                    "&:hover": { bgcolor: "#dfb93b" },
                    "&.Mui-disabled": { bgcolor: "rgba(206, 167, 44, 0.3)", color: "rgba(26, 22, 29, 0.5)" },
                  }}
                >
                  {processingPlanId === plan._id ? "Processing..." : "Upgrade"}
                </Button>
              ) : (
                <Button
                  fullWidth
                  variant="contained"
                  onClick={() => handleOpenCouponModal(plan, false)}
                  disabled={isDisabled || processingPlanId === plan._id}
                  startIcon={processingPlanId === plan._id ? <CircularProgress size={13} color="inherit" /> : <CreditCardIcon sx={{ fontSize: 15 }} />}
                  size="small"
                  sx={{
                    py: 0.9,
                    borderRadius: "999px",
                    bgcolor: "#CEA72C",
                    color: "#1A161D",
                    fontWeight: 700,
                    fontSize: "0.74rem",
                    "&:hover": { bgcolor: "#dfb93b" },
                    "&.Mui-disabled": {
                      bgcolor: "rgba(206, 167, 44, 0.3)",
                      color: "rgba(26, 22, 29, 0.5)",
                    },
                  }}
                >
                  {processingPlanId === plan._id ? "Processing..." : "Subscribe"}
                </Button>
              )}
            </CardActions>
          </Card>
        </motion.div>
      </Grid>
    );
  };

  // ─────────────────────────────────────────────────────────────
  // Skeleton loader
  // ─────────────────────────────────────────────────────────────
  if (showFirstRenderLoader) {
    return (
      <Box sx={{ minHeight: "100vh", bgcolor: "#f5f5f5", py: 2 }}>
        <Container maxWidth="xl">
          <Box sx={{ mb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Box>
              <Typography variant="h5" fontWeight={700} sx={{ color: "text.primary", fontSize: { xs: "1.2rem", sm: "1.35rem", md: "1.5rem" }, mb: 0.2 }}>
                Payment Plans
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ fontSize: "0.75rem" }}>
                Choose the perfect plan for your team
              </Typography>
            </Box>
            <Skeleton variant="rounded" width={120} height={32} sx={{ borderRadius: 2 }} />
          </Box>

          {/* Custom Plan Skeleton */}
          <Box sx={{ mb: 3.5 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
              <Avatar sx={{ bgcolor: alpha("#9c27b0", 0.1), color: "#9c27b0", width: 28, height: 28 }}>
                <BuildIcon sx={{ fontSize: 16 }} />
              </Avatar>
              <Typography fontWeight={600} sx={{ fontSize: "0.95rem", color: "text.primary" }}>
                Your Custom Plan
              </Typography>
            </Box>
            <Grid container spacing={2} alignItems="stretch">
              <PlanCardSkeleton isCustom />
            </Grid>
          </Box>

          <Divider sx={{ my: 3, borderColor: alpha(theme.palette.primary.main, 0.14) }} />

          <Box sx={{ mb: 3.5 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
              <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1), color: theme.palette.primary.main, width: 28, height: 28 }}>
                <CreditCardIcon sx={{ fontSize: 16 }} />
              </Avatar>
              <Typography fontWeight={600} sx={{ fontSize: "0.95rem", color: "text.primary" }}>
                Subscription Plans
              </Typography>
            </Box>
            <Grid container spacing={2} alignItems="stretch">
              <PlanCardSkeleton />
              <PlanCardSkeleton />
              <PlanCardSkeleton />
            </Grid>
          </Box>

          <Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
              <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1), color: theme.palette.primary.main, width: 28, height: 28 }}>
                <AddIcon sx={{ fontSize: 16 }} />
              </Avatar>
              <Typography fontWeight={600} sx={{ fontSize: "0.95rem", color: "text.primary" }}>
                Add-on Plans
              </Typography>
            </Box>
            <Grid container spacing={2} alignItems="stretch">
              <PlanCardSkeleton />
            </Grid>
          </Box>
        </Container>
      </Box>
    );
  }

  // ─────────────────────────────────────────────────────────────
  // Main render
  // ─────────────────────────────────────────────────────────────
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f5f5", py: 2 }}>
      <ToastContainer position="top-right" autoClose={5000} hideProgressBar={false} newestOnTop closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover theme="light" style={{ top: "70px" }} />

      <Container maxWidth="xl">
        {/* Header */}
        <Box sx={{ mb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Box>
            <Typography variant="h5" fontWeight={700} sx={{ color: "text.primary", fontSize: { xs: "1.2rem", sm: "1.35rem", md: "1.5rem" }, mb: 0.2 }}>
              Payment Plans
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ fontSize: "0.75rem" }}>
              Choose the perfect plan for your team
            </Typography>
          </Box>
          <Button
            variant="outlined"
            startIcon={<HistoryIcon sx={{ fontSize: 16 }} />}
            onClick={() => setHistoryDialogOpen(true)}
            sx={{ borderRadius: 2, borderColor: alpha(theme.palette.primary.main, 0.3), color: theme.palette.primary.main, fontSize: "0.75rem", py: 0.6, px: 1.5 }}
          >
            Payment History
          </Button>
        </Box>

        {/* Revenue Summary for Superadmin */}
        {authUser?.role === "superadmin" && revenueSummary && (
          <Paper sx={{ mb: 2, p: 1.5, borderRadius: 2, bgcolor: alpha(theme.palette.primary.main, 0.02) }}>
            <Grid container spacing={1.5}>
              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ textAlign: "center" }}>
                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: "0.7rem" }}>Total Revenue</Typography>
                  <Typography fontWeight={700} color="primary.main" sx={{ fontSize: "1rem" }}>₹{revenueSummary.totalRevenue?.toLocaleString()}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ textAlign: "center" }}>
                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: "0.7rem" }}>Current Month</Typography>
                  <Typography fontWeight={700} color="success.main" sx={{ fontSize: "1rem" }}>₹{revenueSummary.currentMonthRevenue?.toLocaleString()}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ textAlign: "center" }}>
                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: "0.7rem" }}>Total Discounts</Typography>
                  <Typography fontWeight={700} color="warning.main" sx={{ fontSize: "1rem" }}>₹{revenueSummary.totalDiscount?.toLocaleString()}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ textAlign: "center" }}>
                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: "0.7rem" }}>Growth</Typography>
                  <Typography fontWeight={700} color={revenueSummary.growthPercentage >= 0 ? "success.main" : "error.main"} sx={{ fontSize: "1rem" }}>
                    {revenueSummary.growthPercentage}%
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        )}

        {/* Admin stats */}
        {authUser?.role === "superadmin" && allPaymentHistory && (
          <Paper sx={{ mb: 2, p: 1.5, borderRadius: 2, bgcolor: alpha(theme.palette.info.main, 0.02) }}>
            <Grid container spacing={1.5}>
              <Grid item xs={12} sm={4}>
                <Box sx={{ textAlign: "center" }}>
                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: "0.7rem" }}>Total Completed Amount</Typography>
                  <Typography fontWeight={700} color="info.main" sx={{ fontSize: "1rem" }}>₹{totalCompletedAmount?.toLocaleString()}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Box sx={{ textAlign: "center" }}>
                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: "0.7rem" }}>Paid Users</Typography>
                  <Typography fontWeight={700} color="info.main" sx={{ fontSize: "1rem" }}>{numberOfPaidUsers}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Box sx={{ textAlign: "center" }}>
                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: "0.7rem" }}>Average Revenue</Typography>
                  <Typography fontWeight={700} color="info.main" sx={{ fontSize: "1rem" }}>₹{averageRevenue?.toLocaleString()}</Typography>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        )}

        {/* ✅ Subscription status alert — driven by API response */}
        {/* {subscriptionInfo?.hasSubscription && (
          <Alert
            severity={isSubscriptionExpired ? "warning" : "info"}
            icon={isSubscriptionExpired ? <WarningIcon sx={{ fontSize: 18 }} /> : <InfoIcon sx={{ fontSize: 18 }} />}
            sx={{
              mb: 3,
              borderRadius: 1.5,
              border: "1px solid",
              borderColor: isSubscriptionExpired ? alpha(theme.palette.warning.main, 0.2) : alpha(theme.palette.primary.main, 0.2),
            }}
          >
            <AlertTitle sx={{ fontWeight: 600, fontSize: "0.85rem", color: isSubscriptionExpired ? theme.palette.warning.main : theme.palette.primary.main }}>
              {isSubscriptionExpired ? "Subscription Expired" : "Active Subscription"}
            </AlertTitle>
            <Typography variant="caption" sx={{ fontSize: "0.7rem" }}>
              {subscriptionInfo.message}
            </Typography>
          </Alert>
        )} */}

        {paymentSuccess && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            <Alert severity="success" onClose={() => setPaymentSuccess(null)} sx={{ mb: 2, borderRadius: 1.5 }}>
              <AlertTitle sx={{ fontSize: "0.85rem" }}>Payment Successful!</AlertTitle>
              <Typography variant="caption" sx={{ fontSize: "0.7rem" }}>{paymentSuccess}</Typography>
            </Alert>
          </motion.div>
        )}

        {/* Custom Plan Section */}
        {isAuthenticated && (
          <Box sx={{ mb: 3.5 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
              <Avatar sx={{ bgcolor: alpha("#9c27b0", 0.1), color: "#9c27b0", width: 28, height: 28 }}>
                <BuildIcon sx={{ fontSize: 16 }} />
              </Avatar>
              <Typography fontWeight={600} sx={{ fontSize: "0.95rem", color: "text.primary" }}>
                {userCustomPlan ? "Your Custom Plan" : "Custom Plan"}
              </Typography>
            </Box>

            {fetchingCustomPlan ? (
              <Grid container spacing={2} sx={{ mb: 1 }}>
                <PlanCardSkeleton isCustom />
              </Grid>
            ) : userCustomPlan ? (
              <Grid container spacing={2} sx={{ mb: 1 }}>
                <Grid item xs={12} md={6} lg={4}>
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} style={{ width: "100%", height: "100%" }}>
                    <Card elevation={0} sx={{
                        position: "relative",
                        overflow: "hidden",
                        borderRadius: 3,
                        bgcolor: "#282628",
                        border: "1px solid",
                        borderColor: isCustomPlanActive ? "#10b981" : isCustomPlanPrevious ? alpha("#ef4444", 0.6) : "rgba(206, 167, 44, 0.45)",
                        boxShadow: "0 14px 32px rgba(26, 22, 29, 0.16)", height: "100%", display: "flex", flexDirection: "column",
                      }}
                    >
                      <Box
                        sx={{
                          position: "absolute",
                          top: 18,
                          right: -36,
                          zIndex: 10,
                          background: isCustomPlanActive
                            ? "linear-gradient(135deg, #10b981 0%, #059669 100%)"
                            : isCustomPlanPrevious
                            ? "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)"
                            : "linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)",
                          color: "#ffffff",
                          fontWeight: 700,
                          fontSize: isCustomPlanPrevious ? "0.55rem" : "0.6rem",
                          py: 0.5,
                          px: 1,
                          transform: "rotate(45deg)",
                          boxShadow: isCustomPlanPrevious
                            ? "0 2px 8px rgba(220, 38, 38, 0.4)"
                            : isCustomPlanActive
                            ? "0 2px 8px rgba(16, 185, 129, 0.4)"
                            : "0 2px 8px rgba(168, 85, 247, 0.4)",
                          textTransform: "uppercase",
                          letterSpacing: "0.6px",
                          width: "140px",
                          textAlign: "center",
                          pointerEvents: "none",
                        }}
                      >
                        {isCustomPlanActive ? "ACTIVE" : isCustomPlanPrevious ? "PREVIOUS PLAN" : "YOUR PLAN"}
                      </Box>

                      <CardContent sx={{ p: 2.5, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                            <Avatar sx={{ bgcolor: "rgba(206, 167, 44, 0.16)", color: "#CEA72C", width: 34, height: 34 }}>
                              <BuildIcon sx={{ fontSize: 18 }} />
                            </Avatar>
                            <Box>
                              <Typography fontWeight={700} sx={{ color: "#FFFFFF", fontSize: "0.98rem", lineHeight: 1.2 }}>
                                {userCustomPlan.name}
                              </Typography>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, mt: 0.4 }}>
                                <Typography variant="caption" sx={{ color: "#EDD3FA", fontWeight: 500, fontSize: "0.68rem" }}>
                                  Custom Plan
                                </Typography>
                                <Chip
                                  label={userCustomPlan.duration}
                                  size="small"
                                  sx={{
                                    bgcolor: "rgba(255, 255, 255, 0.12)",
                                    color: "#FFFFFF",
                                    fontWeight: 600,
                                    fontSize: "0.62rem",
                                    height: 18,
                                  }}
                                />
                              </Box>
                            </Box>
                          </Box>
                        </Box>

                        <Box sx={{ mb: 1.5 }}>
                          <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.8 }}>
                            <Typography fontWeight={800} sx={{ color: "#CEA72C", fontSize: "1.85rem", lineHeight: 1 }}>
                              ₹{userCustomPlan.price}
                            </Typography>
                            <Typography variant="caption" fontWeight={500} sx={{ color: "#EDD3FA", fontSize: "0.75rem" }}>
                              / {userCustomPlan.duration}
                            </Typography>
                          </Box>
                        </Box>

                        <Box sx={{ display: "flex", alignItems: "center", gap: 0.8, mb: 1.5, p: 1, bgcolor: "rgba(255, 255, 255, 0.08)", border: "1px solid rgba(255, 255, 255, 0.1)", borderRadius: 1.5 }}>
                          <PeopleIcon sx={{ color: "#CEA72C", fontSize: 16 }} />
                          <Typography variant="caption" sx={{ color: "#EDD3FA", fontSize: "0.75rem" }}>
                            Custom tailored for <Box component="span" fontWeight={700} color="#FFFFFF">{userCustomPlan.maxUsers}</Box> users
                          </Typography>
                        </Box>

                        <Divider sx={{ mb: 1.5, borderColor: "rgba(255, 255, 255, 0.14)" }} />

                        <Box sx={{ flexGrow: 1 }}>
                          <Typography fontWeight={700} sx={{ color: "#FFFFFF", mb: 0.8, fontSize: "0.75rem" }}>
                            What's included:
                          </Typography>
                          {renderPlanDescription(userCustomPlan.description, true)}
                        </Box>

                        {/* ✅ Expired badge */}
                        {isCustomPlanPrevious && (
                          <Box sx={{
                            mt: 1.5,
                            p: 0.9,
                            bgcolor: alpha("#ef4444", 0.14),
                            border: `1px solid ${alpha("#ef4444", 0.35)}`,
                            borderRadius: 1.5,
                            textAlign: "center",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 0.8,
                          }}>
                            <WarningIcon sx={{ color: "#f87171", fontSize: 15 }} />
                            <Typography variant="caption" sx={{ color: "#FCA5A5", fontWeight: 600, fontSize: "0.7rem", letterSpacing: "0.2px" }}>
                              Subscription Expired — Please renew
                            </Typography>
                          </Box>
                        )}
                      </CardContent>

                      <CardActions sx={{ p: 2.5, pt: 0 }}>
                        {/* ✅ Active and NOT expired */}
                        {isCustomPlanActive ? (
                          <Box sx={{ display: "flex", gap: 0.8, width: "100%" }}>
                            <Button fullWidth variant="contained" disabled startIcon={<CheckCircleIcon sx={{ fontSize: 14 }} />} size="small" sx={{ py: 0.85, borderRadius: "999px", bgcolor: "rgba(255, 255, 255, 0.16)", color: "#FFFFFF", fontWeight: 700, fontSize: "0.72rem", "&.Mui-disabled": { bgcolor: "rgba(255, 255, 255, 0.16)", color: "#FFFFFF" } }}>
                              Active Plan
                            </Button>
                            <Button
                              variant="outlined"
                              size="small"
                              onClick={() => handleOpenCancelDialog(userCustomPlan, userCustomPlan.name)}
                              disabled={isCancelling}
                              startIcon={<CancelIcon sx={{ fontSize: 13 }} />}
                              sx={{ py: 0.85, borderRadius: "999px", borderColor: "rgba(248, 113, 113, 0.65)", color: "#FCA5A5", fontWeight: 600, fontSize: "0.68rem", minWidth: "auto", px: 1.5, "&:hover": { borderColor: "#f87171", bgcolor: "rgba(239, 68, 68, 0.15)" } }}
                            >
                              Cancel
                            </Button>
                          </Box>
                        ) : isCustomPlanPrevious ? (
                          // ✅ Expired custom plan → Edit + Renew
                          <>
                            <Button
                              fullWidth
                              variant="outlined"
                              onClick={handleOpenEditCustomPlan}
                              startIcon={<EditIcon sx={{ fontSize: 15 }} />}
                              size="small"
                              sx={{ py: 0.85, borderRadius: "999px", borderColor: "rgba(255, 255, 255, 0.28)", color: "#FFFFFF", fontWeight: 600, fontSize: "0.72rem", mr: 0.8, "&:hover": { borderColor: "#CEA72C", color: "#CEA72C", bgcolor: "rgba(206, 167, 44, 0.08)" } }}
                            >
                              Edit Plan
                            </Button>
                            <Button
                              fullWidth
                              variant="contained"
                              onClick={handlePurchaseCustomPlan}
                              startIcon={<CreditCardIcon sx={{ fontSize: 15 }} />}
                              size="small"
                              sx={{ py: 0.85, borderRadius: "999px", bgcolor: "#CEA72C", color: "#1A161D", fontWeight: 700, fontSize: "0.72rem", "&:hover": { bgcolor: "#dfb93b" } }}
                            >
                              Renew
                            </Button>
                          </>
                        ) : (
                          // ✅ Not purchased yet → Edit + Subscribe
                          <>
                            <Button
                              fullWidth
                              variant="outlined"
                              onClick={handleOpenEditCustomPlan}
                              startIcon={<EditIcon sx={{ fontSize: 15 }} />}
                              size="small"
                              sx={{ py: 0.85, borderRadius: "999px", borderColor: "rgba(255, 255, 255, 0.28)", color: "#FFFFFF", fontWeight: 600, fontSize: "0.72rem", mr: 0.8, "&:hover": { borderColor: "#CEA72C", color: "#CEA72C", bgcolor: "rgba(206, 167, 44, 0.08)" } }}
                            >
                              Edit Plan
                            </Button>
                            <Button
                              fullWidth
                              variant="contained"
                              onClick={handlePurchaseCustomPlan}
                              disabled={hasActiveSubscription}
                              startIcon={<CreditCardIcon sx={{ fontSize: 15 }} />}
                              size="small"
                              sx={{ py: 0.85, borderRadius: "999px", bgcolor: "#CEA72C", color: "#1A161D", fontWeight: 700, fontSize: "0.72rem", "&:hover": { bgcolor: "#dfb93b" }, "&.Mui-disabled": { bgcolor: "rgba(206, 167, 44, 0.3)", color: "rgba(26, 22, 29, 0.5)" } }}
                            >
                              Subscribe
                            </Button>
                          </>
                        )}
                      </CardActions>
                    </Card>
                  </motion.div>
                </Grid>
              </Grid>
            ) : (
              <Grid container spacing={2} sx={{ mb: 1 }}>
                <Grid item xs={12} md={6} lg={4}>
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} style={{ width: "100%", height: "100%" }}>
                    <Card
                      elevation={0}
                      sx={{
                        position: "relative",
                        overflow: "hidden",
                        borderRadius: 3,
                        border: "1px solid",
                        borderColor: "rgba(206, 167, 44, 0.45)",
                        bgcolor: "#282628",
                        boxShadow: "0 14px 32px rgba(26, 22, 29, 0.16)",
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        transition: "all 0.3s ease",
                        "&:hover": {
                          transform: "translateY(-4px)",
                          boxShadow: "0 18px 36px -10px rgba(26, 22, 29, 0.45)",
                          borderColor: "#CEA72C",
                        },
                      }}
                    >
                      <Box
                        sx={{
                          position: "absolute",
                          top: 14,
                          right: -30,
                          zIndex: 10,
                          background: "#CEA72C",
                          color: "#1A161D",
                          fontWeight: 700,
                          fontSize: "0.58rem",
                          py: 0.3,
                          px: 2.2,
                          transform: "rotate(45deg)",
                          boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                          textTransform: "uppercase",
                          letterSpacing: "0.3px",
                          width: "105px",
                          textAlign: "center",
                        }}
                      >
                        CUSTOM
                      </Box>

                      <CardContent sx={{ p: 2.5, flexGrow: 1, display: "flex", flexDirection: "column" }}>
                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1.5, pr: 5 }}>
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
                            <Avatar sx={{ bgcolor: "rgba(206, 167, 44, 0.16)", color: "#CEA72C", width: 32, height: 32 }}>
                              <BuildIcon sx={{ fontSize: 18 }} />
                            </Avatar>
                            <Box>
                              <Typography fontWeight={700} sx={{ color: "#FFFFFF", fontSize: "0.98rem", lineHeight: 1.2 }}>
                                Custom Plan
                              </Typography>
                              <Typography variant="caption" sx={{ color: "#EDD3FA", fontWeight: 500, fontSize: "0.68rem" }}>
                                Tailored to your needs
                              </Typography>
                            </Box>
                          </Box>
                          <Chip label="Flexible" size="small" sx={{ bgcolor: "rgba(255, 255, 255, 0.12)", color: "#FFFFFF", fontWeight: 600, fontSize: "0.65rem", height: 22 }} />
                        </Box>

                        <Box sx={{ mb: 1.5 }}>
                          <Box sx={{ display: "flex", alignItems: "baseline", gap: 0.8 }}>
                            <Typography fontWeight={800} sx={{ color: "#CEA72C", fontSize: "1.6rem", lineHeight: 1.1 }}>
                              Pay as you go
                            </Typography>
                          </Box>
                          <Typography variant="caption" sx={{ color: "#EDD3FA", fontSize: "0.72rem", mt: 0.3, display: "block" }}>
                            Price calculated based on your team size
                          </Typography>
                        </Box>

                        <Box sx={{ display: "flex", alignItems: "center", gap: 0.8, mb: 1.5, p: 1, bgcolor: "rgba(255, 255, 255, 0.08)", border: "1px solid rgba(255, 255, 255, 0.1)", borderRadius: 1.5 }}>
                          <PeopleIcon sx={{ color: "#CEA72C", fontSize: 16 }} />
                          <Typography variant="caption" sx={{ color: "#EDD3FA", fontSize: "0.75rem" }}>
                            Choose <Box component="span" fontWeight={700} color="#FFFFFF">exact user limit</Box> & duration
                          </Typography>
                        </Box>

                        <Divider sx={{ mb: 1.5, borderColor: "rgba(255, 255, 255, 0.14)" }} />

                        <Box sx={{ flexGrow: 1 }}>
                          <Typography fontWeight={700} sx={{ color: "#FFFFFF", mb: 0.8, fontSize: "0.75rem" }}>
                            What's included:
                          </Typography>
                          <Box sx={{ mb: 1, textAlign: "left", width: "100%" }}>
                            {[
                              "Custom user limits according to your requirements",
                              "Flexible monthly or yearly billing intervals",
                              "Full employee route history & live tracking",
                              "Instant price calculation & transparent billing",
                            ].map((feature, idx) => (
                              <Box key={idx} sx={{ display: "flex", alignItems: "flex-start", gap: 0.75, mb: 0.5 }}>
                                <CheckIcon sx={{ color: "#CEA72C", fontSize: 14, mt: 0.2, flexShrink: 0 }} />
                                <Typography variant="caption" sx={{ color: "rgba(255, 255, 255, 0.9)", fontSize: "0.74rem", lineHeight: 1.4 }}>
                                  {feature}
                                </Typography>
                              </Box>
                            ))}
                          </Box>
                        </Box>
                      </CardContent>

                      <CardActions sx={{ p: 2.5, pt: 0 }}>
                        <Button
                          fullWidth
                          variant="contained"
                          onClick={handleOpenCreateCustomPlan}
                          startIcon={<BuildIcon sx={{ fontSize: 15 }} />}
                          size="small"
                          sx={{
                            py: 0.9,
                            borderRadius: "999px",
                            bgcolor: "#CEA72C",
                            color: "#1A161D",
                            fontSize: "0.74rem",
                            fontWeight: 700,
                            "&:hover": { bgcolor: "#dfb93b" },
                          }}
                        >
                          Create Custom Plan
                        </Button>
                      </CardActions>
                    </Card>
                  </motion.div>
                </Grid>
              </Grid>
            )}
          </Box>
        )}

        {/* Payment Status Alerts */}
        <AnimatePresence>
          {paymentStatus === "processing" && (
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <Alert severity="info" sx={{ mb: 2, borderRadius: 1.5 }}>
                <AlertTitle sx={{ fontSize: "0.85rem" }}>Processing Payment</AlertTitle>
                <Typography variant="caption" sx={{ fontSize: "0.7rem" }}>Please wait while we process your payment...</Typography>
              </Alert>
            </motion.div>
          )}
          {orderError && (
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <Alert severity="error" onClose={() => dispatch(clearPaymentState())} sx={{ mb: 2, borderRadius: 1.5 }}>
                <AlertTitle sx={{ fontSize: "0.85rem" }}>Payment Error</AlertTitle>
                <Typography variant="caption" sx={{ fontSize: "0.7rem" }}>{orderError?.message || "An error occurred"}</Typography>
              </Alert>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subscription Plans */}
        <Divider sx={{ mb: 3, borderColor: alpha(theme.palette.primary.main, 0.14) }} />
        <Box sx={{ mb: 3.5 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
            <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1), color: theme.palette.primary.main, width: 28, height: 28 }}>
              <CreditCardIcon sx={{ fontSize: 16 }} />
            </Avatar>
            <Typography fontWeight={600} sx={{ fontSize: "0.95rem", color: "text.primary" }}>
              Subscription Plans
            </Typography>
          </Box>
          <Grid container spacing={2} alignItems="stretch">
            {plansLoading ? (
              <><PlanCardSkeleton /><PlanCardSkeleton /><PlanCardSkeleton /></>
            ) : subscriptionPlans.length > 0 ? (
              subscriptionPlans.map((plan, index) => renderPlanCard(plan, index, false))
            ) : (
              <Grid item xs={12}>
                <Paper sx={{ p: 3, textAlign: "center", borderRadius: 2 }}>
                  <CreditCardIcon sx={{ fontSize: 32, color: alpha(theme.palette.primary.main, 0.3), mb: 1 }} />
                  <Typography variant="body2" color="text.secondary" gutterBottom sx={{ fontSize: "0.85rem" }}>No subscription plans available</Typography>
                </Paper>
              </Grid>
            )}
          </Grid>
        </Box>

        {/* Add-on Plans */}
        {!plansLoading && addOnPlans.length > 0 && (
          <Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
              <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1), color: theme.palette.primary.main, width: 28, height: 28 }}>
                <AddIcon sx={{ fontSize: 16 }} />
              </Avatar>
              <Typography fontWeight={600} sx={{ fontSize: "0.95rem", color: "text.primary" }}>
                Add-on Plans
              </Typography>
            </Box>
            <Grid container spacing={2} alignItems="stretch">
              {addOnPlans.map((plan, index) => renderPlanCard(plan, index, true))}
            </Grid>
          </Box>
        )}

        {/* Coupon Popup */}
        <CouponPopup
          open={couponPopupOpen}
          onClose={() => { setCouponPopupOpen(false); setSelectedPlanForCoupon(null); }}
          onApplyCoupon={handleApplyCoupon}
          planPrice={selectedPlanForCoupon?.price || 0}
          planName={selectedPlanForCoupon?.name || ""}
        />

        {/* Custom Plan Popup */}
        <CustomPlanPopup
          open={customPlanPopupOpen}
          onClose={handleCloseCustomPlanPopup}
          onSubmit={handleCreateCustomPlan}
          planData={customPlanData}
          setPlanData={setCustomPlanData}
          errors={customPlanErrors}
          isCreating={isCreatingCustomPlan}
          isEditing={isEditingCustomPlan}
        />

        {/* Base price warning */}
        <Dialog open={basePriceWarningOpen} onClose={() => setBasePriceWarningOpen(false)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: 2.5 } }}>
          <DialogTitle sx={{ bgcolor: alpha(theme.palette.warning.main, 0.12), color: theme.palette.warning.dark, fontSize: "1rem", fontWeight: 600 }}>
            Base Plan Not Found
          </DialogTitle>
          <DialogContent sx={{ pt: 2 }}>
            <Typography className="mt-4" variant="body2" color="text.secondary">{basePriceWarningMessage}</Typography>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5 }}>
            <Button variant="contained" onClick={() => setBasePriceWarningOpen(false)}>OK</Button>
          </DialogActions>
        </Dialog>

        {/* Payment History Dialog */}
        <PaymentHistoryDialog
          open={historyDialogOpen}
          onClose={() => setHistoryDialogOpen(false)}
          paymentHistory={paymentHistory}
          loading={historyLoading}
        />

        {/* Cancel Subscription Dialog */}
        <CancelSubscriptionDialog
          open={cancelDialogOpen}
          onClose={() => { setCancelDialogOpen(false); setPlanToCancel(null); }}
          onConfirm={handleConfirmCancel}
          isCancelling={isCancelling}
          planName={planToCancel?.planName || ""}
        />
      </Container>
    </Box>
  );
};

export default PaymentPlans;