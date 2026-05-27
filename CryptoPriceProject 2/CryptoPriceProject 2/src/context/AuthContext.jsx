import React, { createContext, useContext, useState, useEffect } from 'react';

/**
 * 1. Create the Context: 
 * createContext() creates a "context object". When React renders a component that subscribes 
 * to this Context object, it will read the current context value from the closest matching 
 * Provider above it in the tree.
 */
const AuthContext = createContext();

/**
 * 2. Custom Hook for easy access:
 * This is a custom hook that wraps the useContext hook. Instead of importing both 
 * useContext and AuthContext in every file, components can just import `useAuth()` 
 * to get the authentication state and functions.
 */
export const useAuth = () => useContext(AuthContext);

/**
 * 3. The Provider Component:
 * This component will wrap our app (or part of it) and provide the auth state to all its descendants.
 * `children` is a special prop in React that represents the nested components inside this provider.
 */
export const AuthProvider = ({ children }) => {
  // `user` state holds the current logged-in user object. null means no user is logged in.
  const [user, setUser] = useState(null);

  /**
   * useEffect runs once when the app loads (because of the empty dependency array []).
   * It checks if a user session was previously saved in the browser's localStorage.
   */
  useEffect(() => {
    // Check if user is logged in
    const storedUser = localStorage.getItem('crypto_user_session');
    if (storedUser) {
      try {
        // Parse the JSON string back into a JavaScript object and set it in state
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse user session");
      }
    }
  }, []);

  // Function to handle logging in with email and password
  const login = (email, password) => {
    // We return a Promise to simulate an asynchronous network request (like an API call)
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Retrieve "registered" users from localStorage (simulating a database)
        const users = JSON.parse(localStorage.getItem('crypto_users') || '[]');
        
        // Find if the user exists and the password matches
        const existingUser = users.find(u => u.email === email && u.password === password);
        
        if (existingUser) {
          // If valid, create a session object (without the password for security)
          const sessionUser = { name: existingUser.name, email: existingUser.email };
          
          // Update React state
          setUser(sessionUser);
          
          // Save session to localStorage so they stay logged in after a page refresh
          localStorage.setItem('crypto_user_session', JSON.stringify(sessionUser));
          resolve(sessionUser); // Successfully resolve the promise
        } else {
          reject(new Error("Invalid email or password")); // Reject if no match found
        }
      }, 800); // Simulate network delay of 800ms
    });
  };

  // Function to simulate Google login
  const loginWithGoogle = () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simulate google login with a mock user
        const googleUser = { name: "Demo User", email: "demo@gmail.com" };
        setUser(googleUser);
        localStorage.setItem('crypto_user_session', JSON.stringify(googleUser));
        resolve(googleUser);
      }, 1000);
    });
  };

  // Function to handle new user registration
  const signup = (name, email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('crypto_users') || '[]');
        
        // Check if a user with this email already exists
        if (users.find(u => u.email === email)) {
          reject(new Error("User with this email already exists"));
          return;
        }
        
        // Create new user object and save to our mock database (localStorage)
        const newUser = { name, email, password };
        users.push(newUser);
        localStorage.setItem('crypto_users', JSON.stringify(users));
        
        // Automatically log them in after signup
        const sessionUser = { name, email };
        setUser(sessionUser);
        localStorage.setItem('crypto_user_session', JSON.stringify(sessionUser));
        
        resolve(sessionUser);
      }, 800);
    });
  };

  // Function to log out the user
  const logout = () => {
    setUser(null); // Clear state
    localStorage.removeItem('crypto_user_session'); // Clear browser storage
  };

  // 4. Return the Provider Component:
  // The `value` prop contains everything we want to make available to child components.
  // Any component inside this provider can access `user`, `login`, `signup`, etc., using `useAuth()`.
  return (
    <AuthContext.Provider value={{ user, login, signup, loginWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
