import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  Tooltip,
  Badge,
  Box,
  alpha,
  useTheme,
  Chip,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Notifications as NotificationsIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Person as PersonIcon,
  Email as EmailIcon,
} from '@mui/icons-material';
import { logout, logoutUser } from '../../redux/slices/authSlice';
import LogoutModal from '../models/LogoutModal';

const Navbar = ({ sidebarCollapsed, onToggleSidebar, isMobile, mobileOpen }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = useState(null);
  const [notificationAnchor, setNotificationAnchor] = useState(null);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  // Get user from auth slice (SAME AS SIDEBAR)
  const { user, role_id, isImpersonating } = useSelector((state) => state.auth);
  // Get user info from user slice
  const { userInfo } = useSelector((state) => state.user);

  // Get stored user for fallback only
  const getStoredUser = () => {
    try {
      const stored = localStorage.getItem('user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  };

  const storedUser = getStoredUser();

  // PRIORITIZE Redux auth user FIRST (like Sidebar), then fallback to storedUser
  const effectiveUser = user || storedUser;
  const effectiveRoleId = user?.role_id || storedUser?.role_id || role_id;

  // Determine role name based on role_id
  const getRoleName = () => {
    if (Number(effectiveRoleId) === 3) return 'Sub-admin';
    if (Number(effectiveRoleId) === 2) return 'Super Admin';
    return 'Admin';
  };

  const roleName = getRoleName();
  const isSubAdmin = Number(effectiveRoleId) === 3;
  const isSuperAdmin = Number(effectiveRoleId) === 2;

  // Get display name - prioritize Redux user FIRST (like Sidebar)
  // const displayName = effectiveUser?.name || 'Admin User';
  const displayName = userInfo?.name || effectiveUser?.name || 'Admin User';
  const displayEmail = effectiveUser?.email || 'admin@trackify.in';

  // Get avatar URL - prioritize Redux user FIRST
  // const avatarUrl = effectiveUser?.avtar || effectiveUser?.avatar || null;
  const avatarUrl = userInfo?.avtar || effectiveUser?.avtar || effectiveUser?.avatar || null;
  // Get initials for avatar fallback
  const getInitials = (name) => {
    if (!name) return 'A';
    const nameParts = name.split(' ').filter(part => part.length > 0);
    if (nameParts.length >= 2) {
      return (nameParts[0][0] + nameParts[1][0]).toUpperCase();
    }
    return name[0].toUpperCase();
  };

  const userInitials = getInitials(displayName);

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleNotificationOpen = (event) => {
    setNotificationAnchor(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setNotificationAnchor(null);
  };

  const handleLogoutClick = () => {
    handleMenuClose();
    setShowLogoutModal(true);
  };

  const handleConfirmLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
    } catch (err) {
      console.error("Logout API failed:", err);
    }

    localStorage.clear();
    sessionStorage.clear();

    document.cookie.split(";").forEach((c) => {
      document.cookie = c
        .replace(/^ +/, "")
        .replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
    });

    dispatch(logout());
    navigate('/login', { replace: true });
    setShowLogoutModal(false);

    setTimeout(() => {
      window.location.reload();
    }, 100);
  };

  const handleProfile = () => {
    navigate('/profile');
    handleMenuClose();
  };

  const handleConfiguration = () => {
    navigate('/profile', {
      state: { openConfigTab: true }
    });
    handleMenuClose();
  };

  const handleSettings = () => {
    const settingsPath = isSuperAdmin ? '/super-admin/settings' : '/admin/settings';
    navigate(settingsPath);
    handleMenuClose();
  };

  const handleDashboard = () => {
    const dashboardPath = isSuperAdmin ? '/super-admin/dashboard' : '/admin/dashboard';
    navigate(dashboardPath);
  };

  return (
    <>
      <AppBar
        position="sticky"
        sx={{
          bgcolor: 'background.paper',
          color: 'text.primary',
          boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
          borderBottom: '1px solid',
          borderColor: alpha(theme.palette.divider, 0.1),
          width: '100%',
        }}
      >
        <Toolbar sx={{
          justifyContent: 'space-between',
          minHeight: { xs: 56, sm: 64 },
          px: { xs: 1, sm: 2 },
        }}>
          {/* Left side */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 2 } }}>
            <Tooltip title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}>
              <IconButton
                onClick={onToggleSidebar}
                size={isMobile ? "small" : "medium"}
                sx={{
                  color: 'primary.main',
                  '&:hover': {
                    bgcolor: alpha(theme.palette.primary.main, 0.1),
                  },
                }}
              >
                {isMobile ? (
                  <MenuIcon fontSize="small" />
                ) : (
                  <MenuIcon />
                )}
              </IconButton>
            </Tooltip>

            {/* Welcome Text */}
            {!isMobile && (
              <Box sx={{
                display: { xs: 'none', md: 'flex' },
                flexDirection: 'column',
                alignItems: 'flex-start',
                mr: 2,
              }}>
                <Typography
                  component="div"
                  variant="body1"
                  fontWeight={600}
                  sx={{
                    color: 'text.primary',
                    fontSize: '0.9rem',
                    lineHeight: 1.3,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.5
                  }}
                >
                  👋 Welcome back, <span style={{
                    color: isSubAdmin ? theme.palette.secondary.main : theme.palette.primary.main,
                    fontWeight: 700,
                    background: isSubAdmin
                      ? `linear-gradient(135deg, ${theme.palette.secondary.main}, ${theme.palette.secondary.dark})`
                      : `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    display: 'inline-block'
                  }}>{displayName}</span>
                  {isSubAdmin && (
                    <Chip
                      label="Sub-admin"
                      size="small"
                      sx={{
                        ml: 1,
                        height: 18,
                        fontSize: '0.55rem',
                        bgcolor: alpha(theme.palette.secondary.main, 0.15),
                        color: theme.palette.secondary.main,
                        fontWeight: 600,
                      }}
                    />
                  )}
                </Typography>
              </Box>
            )}
          </Box>

          {/* Right side */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.5, sm: 1 } }}>
            <Typography
              variant="caption"
              sx={{
                fontSize: { xs: '0.7rem', sm: '0.78rem' },
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '1px',
                color: isSubAdmin ? theme.palette.secondary.main : theme.palette.primary.main,
              }}
            >
              {roleName}
            </Typography>

            <Tooltip title="Profile">
              <IconButton
                onClick={handleProfileMenuOpen}
                size={isMobile ? "small" : "medium"}
                sx={{
                  ml: { xs: 0.5, sm: 1 },
                  '&:hover': {
                    bgcolor: alpha(theme.palette.primary.main, 0.1),
                  },
                }}
              >
                <Avatar
                  src={avatarUrl}
                  alt={displayName}
                  sx={{
                    width: { xs: 30, sm: 35, md: 40 },
                    height: { xs: 30, sm: 35, md: 40 },
                    bgcolor: isSubAdmin ? theme.palette.secondary.main : theme.palette.primary.main,
                    background: isSubAdmin
                      ? `linear-gradient(135deg, ${theme.palette.secondary.main}, ${theme.palette.secondary.dark})`
                      : `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
                    color: '#fff',
                    fontSize: { xs: '0.7rem', sm: '0.8rem', md: '0.9rem' },
                    fontWeight: 700,
                    boxShadow: `0 4px 10px -2px ${alpha(isSubAdmin ? theme.palette.secondary.main : theme.palette.primary.main, 0.35)}`,
                    border: '2px solid',
                    borderColor: 'background.paper',
                  }}
                >
                  {userInitials}
                </Avatar>
              </IconButton>
            </Tooltip>
          </Box>

          {/* Profile Menu */}
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            MenuListProps={{
              sx: { p: 1 }
            }}
            PaperProps={{
              sx: {
                mt: 1,
                minWidth: { xs: 240, sm: 280 },
                borderRadius: 3,
                boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                border: '1px solid',
                borderColor: alpha(isSubAdmin ? theme.palette.secondary.main : theme.palette.primary.main, 0.1),
              }
            }}
          >
            {/* User Info Header */}
            <Box sx={{
              px: 2,
              py: 2,
              mb: 1,
              borderRadius: 2,
              background: isSubAdmin
                ? `linear-gradient(135deg, ${theme.palette.secondary.main}, ${theme.palette.secondary.dark})`
                : `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
              color: '#fff',
              boxShadow: `0 4px 12px ${alpha(isSubAdmin ? theme.palette.secondary.main : theme.palette.primary.main, 0.3)}`,
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Badge
                  overlap="circular"
                  anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                  variant="dot"
                  sx={{
                    '& .MuiBadge-badge': {
                      backgroundColor: '#10b981',
                      color: '#10b981',
                      boxShadow: `0 0 0 2px ${isSubAdmin ? theme.palette.secondary.main : theme.palette.primary.main}`,
                      width: 12,
                      height: 12,
                      borderRadius: '50%',
                    }
                  }}
                >
                  <Avatar
                    src={avatarUrl}
                    alt={displayName}
                    sx={{
                      width: 48,
                      height: 48,
                      bgcolor: alpha('#ffffff', 0.2),
                      color: '#ffffff',
                      fontSize: '1.2rem',
                      fontWeight: 600,
                      border: '2px solid',
                      borderColor: alpha('#ffffff', 0.5),
                    }}
                  >
                    {userInitials}
                  </Avatar>
                </Badge>
                <Box sx={{ flex: 1, overflow: 'hidden' }}>
                  <Typography variant="subtitle1" fontWeight={700} noWrap sx={{ fontSize: '1rem', mb: 0 }}>
                    {displayName}
                  </Typography>
                  <Typography variant="caption" noWrap sx={{ color: alpha('#ffffff', 0.9), fontSize: '0.75rem', display: 'block', mb: 0.5 }}>
                    {displayEmail}
                  </Typography>
                  <Box sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    backgroundColor: alpha('#ffffff', 0.25),
                    borderRadius: 4,
                    px: 1.2,
                    py: 0.2,
                  }}>
                    <span style={{ fontSize: '0.65rem', fontWeight: 600 }}>{roleName}</span>
                  </Box>
                </Box>
              </Box>
            </Box>

            {/* My Profile Menu Item */}
            <MenuItem onClick={handleProfile} sx={{ py: 1.2, px: 1.5, borderRadius: 1.5, mb: 0.5 }}>
              <PersonIcon sx={{ mr: 1.5, color: '#102c4a', fontSize: 22 }} />
              <Typography variant="body2" sx={{ fontSize: '0.9rem', color: '#102c4a', fontWeight: 600 }}>
                My Profile
              </Typography>
            </MenuItem>

            {/* Configuration Menu Item - Only for Super Admin */}
            {isSuperAdmin && (
              <MenuItem onClick={handleConfiguration} sx={{ py: 1.2, px: 1.5, borderRadius: 1.5 }}>
                <SettingsIcon sx={{ mr: 1.5, color: '#102c4a', fontSize: 22 }} />
                <Typography variant="body2" sx={{ fontSize: '0.9rem', color: '#102c4a', fontWeight: 600 }}>
                  Configuration
                </Typography>
              </MenuItem>
            )}

            {/* Logout Menu Item */}
            <MenuItem
              onClick={handleLogoutClick}
              sx={{
                py: 1.2,
                px: 1.5,
                borderRadius: 1.5,
                color: '#ef4444',
                bgcolor: alpha('#ef4444', 0.08),
                mt: 1,
                '&:hover': {
                  bgcolor: alpha('#ef4444', 0.15),
                }
              }}
            >
              <LogoutIcon sx={{ mr: 1.5, color: '#ef4444', fontSize: 22 }} />
              <Typography variant="body2" sx={{ fontSize: '0.9rem', fontWeight: 600 }}>
                Logout
              </Typography>
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Logout Modal */}
      <LogoutModal
        show={showLogoutModal}
        onHide={() => setShowLogoutModal(false)}
        onConfirm={handleConfirmLogout}
        title="Sign Out"
        message="Are you sure you want to sign out?"
        subMessage="You will be redirected to the login page."
      />
    </>
  );
};

export default Navbar;