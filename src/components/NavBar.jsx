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
    <AppBar position="sticky">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          ResQMesh
        </Typography>
        
        {currentUser && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {!isOfficial && (
              <Button 
                color="inherit" 
                onClick={handleDashboard}
                variant={location.pathname === '/' ? 'outlined' : 'text'}
              >
                Dashboard
              </Button>
            )}
            
            {isOfficial && (
              <Button 
                color="inherit" 
                onClick={handleCommandCenter}
                variant={location.pathname === '/command' ? 'outlined' : 'text'}
                startIcon={<Security />}
              >
                Command Center
              </Button>
            )}
            
            <FormControl size="small" sx={{ minWidth: 120 }}>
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
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'rgba(255, 255, 255, 0.23)',
                  },
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'rgba(255, 255, 255, 0.87)',
                  },
                  '& .MuiSvgIcon-root': {
                    color: 'white',
                  },
                }}
              >
                <MenuItem value="responder">
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Person />
                    Responder
                  </Box>
                </MenuItem>
                <MenuItem value="official">
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Security />
                    Official (Police/Army)
                  </Box>
                </MenuItem>
              </Select>
            </FormControl>
            
            <Chip 
              label={isOfficial ? 'Official' : 'Responder'} 
              color={isOfficial ? 'warning' : 'success'}
              size="small"
              variant="outlined"
              sx={{ 
                color: 'white',
                borderColor: 'rgba(255, 255, 255, 0.7)'
              }}
            />
            
            <Button 
              color="inherit" 
              onClick={handleLogout}
              startIcon={<ExitToApp />}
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