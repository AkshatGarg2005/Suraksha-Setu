import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Box, 
  Select, 
  MenuItem, 
  FormControl, 
  InputLabel, 
  Chip 
} from '@mui/material';
import { ExitToApp, Security, Person } from '@mui/icons-material';
import { useAuth } from '../auth/AuthContext';
import { useRole } from '../auth/RoleContext';

const NavBar = () => {
  const { currentUser, logout } = useAuth();
  const { role, switchRole, isOfficial } = useRole();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to log out:', error);
    }
  };

  const handleRoleChange = (event) => {
    switchRole(event.target.value);
    if (event.target.value === 'responder' && location.pathname === '/command') {
      navigate('/');
    }
  };

  const handleCommandCenter = () => {
    if (isOfficial) {
      navigate('/command');
    }
  };

  const handleDashboard = () => {
    navigate('/');
  };

  return (
    <AppBar 
      position="sticky" 
      sx={{ 
        background: 'linear-gradient(135deg, #1976d2 0%, #1565c0 100%)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
        backdropFilter: 'blur(10px)'
      }}
    >
      <Toolbar sx={{ minHeight: 72, px: { xs: 2, md: 3 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexGrow: 1 }}>
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 1,
            p: 1,
            borderRadius: 2,
            bgcolor: 'rgba(255,255,255,0.1)'
          }}>
            <Typography variant="h5" component="div" sx={{ 
              fontWeight: 700, 
              background: 'linear-gradient(45deg, #fff, #e3f2fd)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Suraksha-Setu
            </Typography>
          </Box>
          
          {isOfficial && (
            <Chip 
              label="COMMAND MODE" 
              color="warning"
              size="small"
              sx={{ 
                fontWeight: 700,
                animation: 'pulse 2s infinite',
                bgcolor: 'warning.main',
                color: 'warning.contrastText'
              }}
            />
          )}
        </Box>
        
        {currentUser && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, md: 2 } }}>
            {!isOfficial && (
              <Button 
                color="inherit" 
                onClick={handleDashboard}
                variant={location.pathname === '/' ? 'contained' : 'text'}
                sx={{ 
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 600,
                  bgcolor: location.pathname === '/' ? 'rgba(255,255,255,0.2)' : 'transparent',
                  '&:hover': {
                    bgcolor: 'rgba(255,255,255,0.1)'
                  }
                }}
              >
                Dashboard
              </Button>
            )}
            
            {isOfficial && (
              <Button 
                color="inherit" 
                onClick={handleCommandCenter}
                variant={location.pathname === '/command' ? 'contained' : 'text'}
                startIcon={<Security />}
                sx={{ 
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 600,
                  bgcolor: location.pathname === '/command' ? 'rgba(255,255,255,0.2)' : 'transparent',
                  '&:hover': {
                    bgcolor: 'rgba(255,255,255,0.1)'
                  }
                }}
              >
                Command Center
              </Button>
            )}
            
            <FormControl size="small" sx={{ minWidth: 140 }}>
              <InputLabel id="role-select-label" sx={{ color: 'white' }}>
                Role
              </InputLabel>
              <Select
                labelId="role-select-label"
                value={role}
                onChange={handleRoleChange}
                label="Role"
                sx={{ 
                  color: 'white',
                  borderRadius: 2,
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'rgba(255, 255, 255, 0.3)',
                    borderRadius: 2
                  },
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'rgba(255, 255, 255, 0.7)',
                  },
                  '& .MuiSvgIcon-root': {
                    color: 'white',
                  },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'rgba(255, 255, 255, 0.9)',
                  }
                }}
              >
                <MenuItem value="responder" sx={{ borderRadius: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Person color="primary" />
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>Responder</Typography>
                      <Typography variant="caption" color="text.secondary">Field Operations</Typography>
                    </Box>
                  </Box>
                </MenuItem>
                <MenuItem value="official" sx={{ borderRadius: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Security color="warning" />
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>Official</Typography>
                      <Typography variant="caption" color="text.secondary">Command Center</Typography>
                    </Box>
                  </Box>
                </MenuItem>
              </Select>
            </FormControl>
            
            <Chip 
              label={isOfficial ? 'OFFICIAL' : 'RESPONDER'} 
              color={isOfficial ? 'warning' : 'success'}
              size="small"
              icon={isOfficial ? <Security /> : <Person />}
              sx={{ 
                color: 'white',
                borderColor: 'rgba(255, 255, 255, 0.7)',
                fontWeight: 600,
                bgcolor: isOfficial ? 'rgba(255,152,0,0.2)' : 'rgba(76,175,80,0.2)'
              }}
            />
            
            <Button 
              color="inherit" 
              onClick={handleLogout}
              startIcon={<ExitToApp />}
              sx={{
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                bgcolor: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.2)',
                  transform: 'translateY(-1px)'
                },
                transition: 'all 0.2s ease'
              }}
            >
              Logout
            </Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;