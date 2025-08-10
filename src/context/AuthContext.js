// src/context/AuthContext.js
import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const savedUser = await AsyncStorage.getItem('user');
        console.log("Loaded user from storage:", savedUser);
        if (savedUser) {
          setUser(JSON.parse(savedUser));
        }
      } catch (error) {
        console.error("Failed to load user:", error);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const login = async (email, password) => {
    try {
      // Enhanced validation
      if (!validateEmail(email)) {
        throw new Error('Please enter a valid email address (e.g., user@example.com)');
      }
      if (password.length < 6) {
        throw new Error('Password must be at least 6 characters long');
      }
      
      // In production, replace this with actual API call
      const authenticatedUser = { 
        id: Date.now().toString(),
        email,
        name: email.split('@')[0],
        token: Math.random().toString(36).substring(2), // Simulated auth token
        lastLogin: new Date().toISOString()
      };
      
      await AsyncStorage.setItem('user', JSON.stringify(authenticatedUser));
      setUser(authenticatedUser);
      console.log("User logged in:", authenticatedUser);
      return authenticatedUser;
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    }
  };

  const signup = async (email, password, confirmPassword) => {
    try {
      // Enhanced validation
      if (!validateEmail(email)) {
        throw new Error('Please enter a valid email address (e.g., user@example.com)');
      }
      if (password.length < 6) {
        throw new Error('Password must be at least 6 characters long');
      }
      if (password !== confirmPassword) {
        throw new Error('Passwords do not match');
      }
      
      // In production, replace this with actual API call
      const newUser = {
        id: Date.now().toString(),
        email,
        name: email.split('@')[0],
        createdAt: new Date().toISOString(),
        verified: false // Simulated verification status
      };
      
      await AsyncStorage.setItem('user', JSON.stringify(newUser));
      setUser(newUser);
      console.log("New user signed up:", newUser);
      return newUser;
    } catch (error) {
      console.error("Signup failed:", error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('user');
      setUser(null);
      console.log("User logged out");
      return true;
    } catch (error) {
      console.error("Logout failed:", error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      loading, 
      login, 
      signup, 
      logout,
      isAuthenticated: !!user,
      updateUser: setUser // Allows updating user profile
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};