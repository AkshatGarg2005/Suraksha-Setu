import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

import { AuthProvider, useAuth } from './auth/AuthContext';
import { RoleProvider, useRole } from './auth/RoleContext';
import { MessageProvider } from './state/MessageContext';

import NavBar from './components/NavBar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CommandCenter from './pages/CommandCenter';

import './styles.css';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          margin: 0,
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
        },
      },
    },
  },
});

const ResponderRoute = ({ children }) => {
  const { currentUser } = useAuth();
  const { isOfficial } = useRole();
  
  if (!currentUser) return <Navigate to="/login" />;
  if (isOfficial) return <Navigate to="/command" />;
  
  return children;
};

const OfficialRoute = ({ children }) => {
  const { currentUser } = useAuth();
  const { isOfficial } = useRole();
  
  if (!currentUser) return <Navigate to="/login" />;
  if (!isOfficial) return <Navigate to="/" />;
  
  return children;
};

const RoleBasedRedirect = () => {
  const { isOfficial } = useRole();
  return <Navigate to={isOfficial ? "/command" : "/"} />;
};

const AppRoutes = () => {
  const { currentUser } = useAuth();
  
  return (
    <Router>
      {currentUser && <NavBar />}
      <Routes>
        <Route 
          path="/login" 
          element={
            currentUser ? <RoleBasedRedirect /> : <Login />
          } 
        />
        <Route 
          path="/register" 
          element={
            currentUser ? <RoleBasedRedirect /> : <Register />
          } 
        />
        <Route 
          path="/" 
          element={
            <ResponderRoute>
              <Dashboard />
            </ResponderRoute>
          } 
        />
        <Route 
          path="/command" 
          element={
            <OfficialRoute>
              <CommandCenter />
            </OfficialRoute>
          } 
        />
        <Route path="*" element={<RoleBasedRedirect />} />
      </Routes>
    </Router>
  );
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <RoleProvider>
          <MessageProvider>
            <AppRoutes />
          </MessageProvider>
        </RoleProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;