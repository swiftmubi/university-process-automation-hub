// import React, { createContext, useState, useContext, useEffect } from 'react';
// import axiosInstance from '../api/axios';
// import { toast } from 'react-toastify';

// const AuthContext = createContext();

// export const useAuth = () => useContext(AuthContext);

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     loadUser();
//   }, []);

//   const loadUser = async () => {
//     const token = localStorage.getItem('access_token');
//     if (token) {
//       try {
//         const response = await axiosInstance.get('/auth/profile/');
//         setUser(response.data);
//       } catch (error) {
//         console.error('Load user error:', error);
//         localStorage.clear();
//       }
//     }
//     setLoading(false);
//   };

//   const login = async (email, password) => {
//     try {
//       const response = await axiosInstance.post('/auth/login/', { email, password });
//       localStorage.setItem('access_token', response.data.tokens.access);
//       localStorage.setItem('refresh_token', response.data.tokens.refresh);
//       setUser(response.data.user);
//       toast.success('Login successful!');
//       return response.data;
//     } catch (error) {
//       toast.error(error.response?.data?.detail || 'Login failed');
//       throw error;
//     }
//   };

//   const logout = () => {
//     localStorage.clear();
//     setUser(null);
//     toast.info('Logged out successfully');
//   };

//   const value = {
//     user,
//     loading,
//     login,
//     logout,
//     isAuthenticated: !!user,
//   };

//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// };






import React, { createContext, useState, useContext, useEffect } from 'react';
import axiosInstance from '../api/axios';
import { toast } from 'react-toastify';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user on component mount
  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const token = localStorage.getItem('access_token');
    
    if (token) {
      try {
        const response = await axiosInstance.get('/auth/profile/');
        
        // ✅ Set user data correctly
        setUser(response.data);
        
        // Log for debugging
        console.log('User loaded:', response.data);
      } catch (error) {
        console.error('Load user error:', error);
        
        // Clear invalid tokens
        localStorage.clear();
        setUser(null);
      }
    }
    
    setLoading(false);
  };

  const login = async (email, password) => {
    try {
      // Call login API
      const response = await axiosInstance.post('/auth/login/', { email, password });
      
      // Store tokens in localStorage
      localStorage.setItem('access_token', response.data.tokens.access);
      localStorage.setItem('refresh_token', response.data.tokens.refresh);
      
      // ✅ Set user data from response
      setUser(response.data.user);
      
      // Show success toast
      toast.success('Login successful!');
      
      return response.data;
    } catch (error) {
      // Handle login errors
      const errorMessage = error.response?.data?.detail || 'Login failed. Please check your credentials.';
      toast.error(errorMessage);
      throw error;
    }
  };

  const logout = () => {
    // Clear all authentication data
    localStorage.clear();
    setUser(null);
    toast.info('Logged out successfully');
  };

  const register = async (userData) => {
    try {
      // Call registration API
      const response = await axiosInstance.post('/auth/register/', userData);
      
      // ✅ After successful registration, automatically log in
      await login(userData.email, userData.password);
      
      // Show success message
      toast.success('Registration successful! Welcome to University Automation Hub.');
      
      return response.data;
    } catch (error) {
      // Handle registration errors
      const errorMessage = error.response?.data?.detail || 
                          error.response?.data?.email?.[0] ||
                          error.response?.data?.password?.[0] ||
                          'Registration failed. Please try again.';
      toast.error(errorMessage);
      throw error;
    }
  };

  const value = {
    user,
    loading,
    login,
    logout,
    register,  // ✅ Added register function
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};