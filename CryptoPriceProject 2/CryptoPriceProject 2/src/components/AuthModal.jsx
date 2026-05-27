import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

/**
 * AuthModal Component
 * Handles both Login and Signup forms in a single modal popup.
 */
export default function AuthModal({ isOpen, onClose }) {
  // Toggle state between 'Login' mode (true) and 'Signup' mode (false)
  const [isLogin, setIsLogin] = useState(true);
  
  // Form input states (Controlled Components)
  // React controls the value of the input fields via these state variables
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // UI states for loading and error handling
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Consume auth functions from our Context
  const { login, signup, loginWithGoogle } = useAuth();

  // If the modal isn't supposed to be open, render nothing
  if (!isOpen) return null;

  /**
   * Form Submission Handler
   * `e.preventDefault()` stops the browser's default behavior of reloading the page on form submit.
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');       // Clear any previous errors
    setLoading(true);   // Disable the button to prevent multiple clicks
    
    try {
      // Depending on the current mode, call the appropriate context function
      if (isLogin) {
        await login(email, password);
      } else {
        await signup(name, email, password);
      }
      onClose(); // Close the modal on successful login/signup
    } catch (err) {
      // Catch any errors thrown by our AuthContext (e.g., "Invalid email or password")
      setError(err.message);
    } finally {
      // The `finally` block runs whether the try succeeded or failed
      setLoading(false);
    }
  };

  /**
   * Google Login Handler
   * Similar to the email login, but it just calls the Google simulation function.
   */
  const handleGoogleLogin = async () => {
    setError('');
    setLoading(true);
    try {
      await loginWithGoogle();
      onClose();
    } catch (err) {
      setError("Google login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-dark-900/80 backdrop-blur-sm" onClick={onClose} />
      
      {/* Modal Container */}
      <div className="relative w-full max-w-md bg-dark-800 border border-white/10 rounded-2xl shadow-2xl overflow-hidden glass animation-scale-up">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="p-8">
          {/* Header text changes dynamically based on `isLogin` state */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="text-slate-400 text-sm">
              {isLogin ? 'Sign in to access your dashboard.' : 'Sign up to start tracking crypto.'}
            </p>
          </div>

          {/* Third-party auth button */}
          <button 
            onClick={handleGoogleLogin}
            disabled={loading} // Disable button while network request is pending
            className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl bg-white text-dark-900 font-semibold hover:bg-slate-100 transition-colors disabled:opacity-70"
          >
            {/* Google SVG Icon */}
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-1 border-t border-white/10"></div>
            <span className="px-4 text-xs text-slate-500 uppercase tracking-wider">Or</span>
            <div className="flex-1 border-t border-white/10"></div>
          </div>

          {/* 
            Standard HTML Form 
            onSubmit is triggered by pressing "Enter" in an input OR clicking the submit button.
          */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* The Name field is ONLY rendered when `isLogin` is false (Signup mode) */}
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Full Name</label>
                <input 
                  type="text" 
                  required
                  value={name} // Controlled value
                  onChange={(e) => setName(e.target.value)} // Update state on change
                  className="w-full px-4 py-2.5 rounded-xl bg-dark-700/60 border border-white/5 focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/30 text-white placeholder-slate-500 outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>
            )}
            
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Email Address</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-dark-700/60 border border-white/5 focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/30 text-white placeholder-slate-500 outline-none transition-all"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Password</label>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-dark-700/60 border border-white/5 focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/30 text-white placeholder-slate-500 outline-none transition-all"
                placeholder="••••••••"
              />
            </div>

            {/* Conditionally render error messages */}
            {error && <div className="text-red-400 text-sm mt-2">{error}</div>}

            <button 
              type="submit" 
              disabled={loading}
              className="w-full btn-primary py-3 justify-center mt-6 disabled:opacity-70"
            >
              {/* Dynamic button text */}
              {loading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Create Account')}
            </button>
          </form>

          {/* Toggle between Login and Signup modes */}
          <p className="mt-6 text-center text-sm text-slate-400">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button 
              type="button"
              onClick={() => { 
                setIsLogin(!isLogin); // Flip the boolean state
                setError('');         // Clear errors when switching modes
              }}
              className="text-brand-400 hover:text-brand-300 font-medium transition-colors"
            >
              {isLogin ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
