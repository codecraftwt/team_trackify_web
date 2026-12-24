import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  TextField,
  Button,
  IconButton,
  alpha,
  CircularProgress,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import moment from "moment";
import { useTheme } from "@mui/material/styles";

const BasePriceDialog = ({ open, onClose, basePriceData, onSave, loading }) => {
  const theme = useTheme();
  const [newBasePrice, setNewBasePrice] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open && basePriceData) {
      const currentPrice = basePriceData.currentPrice;
      if (currentPrice && currentPrice > 0) {
        setNewBasePrice(currentPrice.toString());
      } else {
        setNewBasePrice("");
      }
    } else if (open && !basePriceData) {
      setNewBasePrice("");
    }
  }, [open, basePriceData]);

  const handleSave = async () => {
    const price = parseFloat(newBasePrice);
    if (!price || price <= 0) {
      return;
    }
    setSaving(true);
    await onSave(price);
    setSaving(false);
  };

  // Helper function to check if price value exists and is valid
  const hasValidPrice = (price) => {
    return price !== null && price !== undefined && price !== 0 && price !== "";
  };

  // Check if price data is available
  const hasPriceData = basePriceData && hasValidPrice(basePriceData.currentPrice);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          overflow: "hidden",
          maxWidth: 380,
          bgcolor: "#FFFFFF",
          boxShadow: "0 20px 50px rgba(26, 22, 29, 0.22)",
        },
      }}
    >
      {/* Compact Stylish Header */}
      <Box
        sx={{
          bgcolor: theme.palette.primary.main,
          color: "#FFFFFF",
          py: 1.5,
          px: 2.25,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
          <Box
            sx={{
              width: 30,
              height: 30,
              borderRadius: 1.5,
              bgcolor: "#CEA72C",
              color: "#1A161D",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <CurrencyRupeeIcon sx={{ fontSize: 17 }} />
          </Box>
          <Box>
            <Typography fontWeight={700} sx={{ fontSize: "0.95rem", color: "#FFFFFF", lineHeight: 1.2 }}>
              {hasPriceData ? "Update Base Price" : "Set Base Price"}
            </Typography>
            <Typography sx={{ fontSize: "0.68rem", color: "#EDD3FA", lineHeight: 1.2, mt: 0.2 }}>
              Custom plan rate per user / month
            </Typography>
          </Box>
        </Box>
        <IconButton
          size="small"
          onClick={onClose}
          sx={{
            color: "rgba(255,255,255,0.75)",
            bgcolor: "rgba(255,255,255,0.08)",
            p: 0.5,
            "&:hover": { color: "#FFFFFF", bgcolor: "rgba(255,255,255,0.16)" },
          }}
        >
          <CloseIcon sx={{ fontSize: 16 }} />
        </IconButton>
      </Box>

      <DialogContent sx={{ p: 2.25 }}>
        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 3 }}>
            <CircularProgress size={26} sx={{ color: theme.palette.primary.main }} />
          </Box>
        ) : (
          <>
            {/* Compact Current Price Card */}
            {hasPriceData && (
              <Box
                sx={{
                  bgcolor: "#FAF6F8",
                  borderRadius: 2,
                  p: 1.5,
                  mb: 1.75,
                  border: "1px solid #E8DFE4",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 1.5,
                }}
              >
                <Box>
                  <Typography
                    variant="caption"
                    sx={{ fontSize: "0.68rem", color: theme.palette.text.secondary, display: "block", fontWeight: 600 }}
                  >
                    Current Price
                  </Typography>
                  <Typography fontWeight={800} sx={{ color: theme.palette.primary.main, fontSize: "1.5rem", lineHeight: 1.15 }}>
                    ₹{basePriceData.currentPrice}
                    <Typography component="span" sx={{ fontSize: "0.7rem", fontWeight: 500, color: theme.palette.text.secondary, ml: 0.5 }}>
                      /user/mo
                    </Typography>
                  </Typography>
                </Box>

                <Box sx={{ textAlign: "right" }}>
                  {basePriceData.previousPrice && hasValidPrice(basePriceData.previousPrice) && (
                    <Typography variant="caption" sx={{ fontSize: "0.65rem", color: theme.palette.text.secondary, display: "block" }}>
                      Prev: <span style={{ textDecoration: "line-through" }}>₹{basePriceData.previousPrice}</span>
                    </Typography>
                  )}
                  {basePriceData.updatedAt && (
                    <Typography variant="caption" sx={{ fontSize: "0.62rem", color: theme.palette.text.secondary, display: "block", mt: 0.25 }}>
                      {moment(basePriceData.updatedAt).format("DD MMM YYYY, HH:mm")}
                    </Typography>
                  )}
                </Box>
              </Box>
            )}

            {/* Message when no price exists */}
            {!hasPriceData && (
              <Box
                sx={{
                  bgcolor: "#FAF6F8",
                  borderRadius: 2,
                  p: 1.5,
                  mb: 1.75,
                  border: "1px solid #E8DFE4",
                  textAlign: "center",
                }}
              >
                <Typography variant="body2" sx={{ fontSize: "0.76rem", color: theme.palette.primary.main, fontWeight: 600 }}>
                  No price set yet. Set the base price below.
                </Typography>
              </Box>
            )}

            {/* Input section */}
            <Box>
              <Typography
                variant="caption"
                sx={{ fontSize: "0.72rem", color: theme.palette.text.primary, display: "block", mb: 0.75, fontWeight: 700 }}
              >
                {hasPriceData ? "New Price (₹ per user/month)" : "Base Price (₹ per user/month)"}
              </Typography>

              <TextField
                size="small"
                type="number"
                value={newBasePrice}
                onChange={(e) => setNewBasePrice(e.target.value)}
                placeholder="Enter price amount"
                fullWidth
                autoFocus={!hasPriceData}
                InputProps={{
                  inputProps: { min: 1, step: 1 },
                  startAdornment: (
                    <Typography sx={{ mr: 0.75, color: theme.palette.primary.main, fontWeight: 700 }}>₹</Typography>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    height: 38,
                    borderRadius: "10px",
                    bgcolor: "#FAF8FA",
                    fontSize: "0.88rem",
                    "& fieldset": { borderColor: "#E8DFE4" },
                    "&:hover fieldset": { borderColor: theme.palette.primary.main },
                    "&.Mui-focused fieldset": { borderColor: theme.palette.primary.main, borderWidth: "1.5px" },
                  },
                }}
              />

              <Typography variant="caption" sx={{ fontSize: "0.66rem", color: theme.palette.text.secondary, display: "block", mt: 1, lineHeight: 1.4 }}>
                Rate shown to users when creating custom plans.
              </Typography>
            </Box>
          </>
        )}
      </DialogContent>

      <DialogActions sx={{ px: 2.25, pb: 2, pt: 0, gap: 1 }}>
        <Button
          fullWidth
          onClick={onClose}
          variant="outlined"
          sx={{
            height: 36,
            borderRadius: "999px",
            fontSize: "0.78rem",
            fontWeight: 600,
            textTransform: "none",
            borderColor: "#E8DFE4",
            color: theme.palette.text.primary,
            "&:hover": {
              borderColor: theme.palette.primary.main,
              bgcolor: alpha(theme.palette.primary.main, 0.04),
            },
          }}
        >
          Cancel
        </Button>
        <Button
          fullWidth
          variant="contained"
          onClick={handleSave}
          disabled={saving || !newBasePrice || parseFloat(newBasePrice) <= 0}
          sx={{
            height: 36,
            borderRadius: "999px",
            fontSize: "0.78rem",
            fontWeight: 700,
            textTransform: "none",
            boxShadow: "none",
            bgcolor: theme.palette.primary.main,
            color: "#FFFFFF",
            "&:hover": {
              bgcolor: theme.palette.primary.dark,
              boxShadow: "none",
            },
            "&.Mui-disabled": {
              bgcolor: alpha(theme.palette.primary.main, 0.35),
              color: "#FFFFFF",
            },
          }}
        >
          {saving ? <CircularProgress size={18} sx={{ color: "white" }} /> : hasPriceData ? "Update" : "Save"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default BasePriceDialog;