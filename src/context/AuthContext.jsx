import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AuthContext = createContext(null);

const initialState = {
  user: null,
  isAuthenticated: false,
  isLoading: true,
};

function authReducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, user: action.payload, isAuthenticated: true, isLoading: false };
    case 'LOGOUT':
      return { ...state, user: null, isAuthenticated: false, isLoading: false };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    const storedUser = localStorage.getItem('vendorbridge_user');
    if (storedUser) {
      dispatch({ type: 'LOGIN', payload: JSON.parse(storedUser) });
    } else {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  const login = (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('vendorbridge_users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
          const { password: _, ...userWithoutPassword } = user;
          localStorage.setItem('vendorbridge_user', JSON.stringify(userWithoutPassword));
          dispatch({ type: 'LOGIN', payload: userWithoutPassword });
          resolve(userWithoutPassword);
        } else {
          // Demo login for pre-seeded users
          const demoUsers = {
            'admin@vendorbridge.com': { id: '1', name: 'Sarah Mitchell', email: 'admin@vendorbridge.com', role: 'admin', avatar: null },
            'officer@vendorbridge.com': { id: '2', name: 'James Chen', email: 'officer@vendorbridge.com', role: 'procurement_officer', avatar: null },
            'vendor@vendorbridge.com': { id: '3', name: 'Michael Rodriguez', email: 'vendor@vendorbridge.com', role: 'vendor', avatar: null },
            'manager@vendorbridge.com': { id: '4', name: 'Emily Watson', email: 'manager@vendorbridge.com', role: 'manager', avatar: null },
          };
          const demoUser = demoUsers[email];
          if (demoUser && password === 'password123') {
            localStorage.setItem('vendorbridge_user', JSON.stringify(demoUser));
            dispatch({ type: 'LOGIN', payload: demoUser });
            resolve(demoUser);
          } else {
            reject(new Error('Invalid credentials'));
          }
        }
      }, 500);
    });
  };

  const signup = (userData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('vendorbridge_users') || '[]');
        const newUser = {
          id: Date.now().toString(),
          ...userData,
          createdAt: new Date().toISOString(),
        };
        users.push(newUser);
        localStorage.setItem('vendorbridge_users', JSON.stringify(users));
        const { password: _, ...userWithoutPassword } = newUser;
        localStorage.setItem('vendorbridge_user', JSON.stringify(userWithoutPassword));
        dispatch({ type: 'LOGIN', payload: userWithoutPassword });
        resolve(userWithoutPassword);
      }, 500);
    });
  };

  const logout = () => {
    localStorage.removeItem('vendorbridge_user');
    dispatch({ type: 'LOGOUT' });
  };

  return (
    <AuthContext.Provider value={{ ...state, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}