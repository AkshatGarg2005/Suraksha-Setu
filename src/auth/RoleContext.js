import React, { createContext, useContext, useState, useEffect } from 'react';

const RoleContext = createContext({});

export const useRole = () => {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
};

export const RoleProvider = ({ children }) => {
  const [role, setRole] = useState(() => {
    return localStorage.getItem('suraksha_setu_role') || 'responder';
  });

  const switchRole = (newRole) => {
    setRole(newRole);
    localStorage.setItem('suraksha_setu_role', newRole);
  };

  const isOfficial = role === 'official';

  const value = {
    role,
    switchRole,
    isOfficial
  };

  return (
    <RoleContext.Provider value={value}>
      {children}
    </RoleContext.Provider>
  );
};