import React, { useState } from "react";
import "./index.css"; // Add this line
// Mock components for demonstration
// Replace your simple Login component with this full-featured one:

function Login({ onNavigate = () => {}, onLogin = () => {}, userType = "student" }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Mock users for demonstration
  const mockUsers = [
    { email: "admin@gigcampus.com", password: "admin123", role: "admin", name: "Admin User" },
    { email: "student@gigcampus.com", password: "student123", role: "student", name: "John Student" },
    { email: "freelancer@gigcampus.com", password: "freelancer123", role: "freelancer", name: "Jane Freelancer" }
  ];

  const getRoleConfig = () => {
    switch (userType) {
      case "admin":
        return {
          title: "Admin Portal",
          subtitle: "Manage your platform with enterprise-level controls",
          icon: "👑",
          color: "purple",
          bgGradient: "from-purple-600 via-purple-700 to-indigo-800",
          cardGradient: "from-purple-50 to-indigo-50",
          accent: "from-purple-500 to-indigo-600"
        };
      case "student":
        return {
          title: "Student Hub",
          subtitle: "Connect with talented freelancers for your projects",
          icon: "🎓",
          color: "blue",
          bgGradient: "from-blue-600 via-cyan-600 to-teal-700",
          cardGradient: "from-blue-50 to-cyan-50",
          accent: "from-blue-500 to-cyan-600"
        };
      case "freelancer":
        return {
          title: "Freelancer Space",
          subtitle: "Discover exciting projects and grow your career",
          icon: "💼",
          color: "emerald",
          bgGradient: "from-emerald-600 via-green-600 to-teal-700",
          cardGradient: "from-emerald-50 to-green-50",
          accent: "from-emerald-500 to-green-600"
        };
      default:
        return {
          title: "Welcome Back",
          subtitle: "Access your personalized dashboard",
          icon: "🔐",
          color: "slate",
          bgGradient: "from-slate-700 via-slate-800 to-slate-900",
          cardGradient: "from-slate-50 to-gray-50",
          accent: "from-slate-500 to-gray-600"
        };
    }
  };

  const config = getRoleConfig();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simulate loading
    await new Promise(resolve => setTimeout(resolve, 1000));

    const user = mockUsers.find(u => u.email === email && u.password === password);
    
    if (user) {
      onLogin(user);
    } else {
      setError("Invalid credentials. Please check your email and password.");
    }
    setIsLoading(false);
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${config.bgGradient} relative overflow-hidden`}>
      {/* Background decoration */}
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-white/5 rounded-full blur-2xl"></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative z-10 flex items-center justify-center min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          {/* Header */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl mb-6 relative overflow-hidden">
              <div className={`absolute inset-0 bg-gradient-to-br ${config.accent} opacity-10`}></div>
              <span className="text-3xl relative z-10">{config.icon}</span>
            </div>
            <h2 className="text-4xl font-bold text-white mb-3">{config.title}</h2>
            <p className="text-lg text-white/80">{config.subtitle}</p>
          </div>
          
          {/* Login Card */}
          <div className="bg-white/95 backdrop-blur-sm py-8 px-6 shadow-2xl rounded-3xl border border-white/20">
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-700 font-medium">{error}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-6">
              <div className="space-y-1">
                <label htmlFor="email" className="block text-sm font-semibold text-gray-800 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    id="email"
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-4 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-300 text-gray-900 placeholder-gray-500"
                    required
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                    <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="password" className="block text-sm font-semibold text-gray-800 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-4 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-300 text-gray-900 placeholder-gray-500"
                    required
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                    <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                    Remember me
                  </label>
                </div>
                <button
                  type="button"
                  className="text-sm font-medium text-blue-600 hover:text-blue-500 transition duration-200"
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                disabled={isLoading}
                className={`w-full flex justify-center items-center py-4 px-6 border border-transparent rounded-xl shadow-lg text-base font-semibold text-white bg-gradient-to-r ${config.accent} hover:shadow-xl transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none`}
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Signing in...
                  </div>
                ) : (
                  <>
                    <span>Sign In</span>
                    <svg className="ml-2 -mr-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </>
                )}
              </button>
            </div>

            {/* Social Login */}
            <div className="mt-8">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500 font-medium">Or continue with</span>
                </div>
              </div>
              
              <div className="mt-6 grid grid-cols-2 gap-3">
                <button className="w-full inline-flex justify-center py-3 px-4 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 hover:border-gray-300 transition duration-200">
                  <svg className="h-5 w-5" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <span className="ml-2">Google</span>
                </button>
                
                <button className="w-full inline-flex justify-center py-3 px-4 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 hover:border-gray-300 transition duration-200">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  <span className="ml-2">GitHub</span>
                </button>
              </div>
            </div>

            {/* Demo Account */}
            <div className={`mt-8 p-5 bg-gradient-to-r ${config.cardGradient} rounded-xl border border-gray-100`}>
              <div className="flex items-center mb-3">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900">Demo Account</h3>
              </div>
              <div className="space-y-1 text-sm">
                <p className="text-gray-700"><span className="font-medium">Email:</span> {userType}@gigcampus.com</p>
                <p className="text-gray-700"><span className="font-medium">Password:</span> {userType}123</p>
              </div>
            </div>

            {/* Navigation */}
            <div className="mt-8 space-y-4">
              <div className="text-center">
                <p className="text-sm text-gray-600">
                  Don't have an account? 
                  <button 
                    onClick={() => onNavigate("register")} 
                    className="ml-1 font-semibold text-blue-600 hover:text-blue-500 transition duration-200"
                  >
                    Create account
                  </button>
                </p>
              </div>

              <div className="text-center">
                <button 
                  onClick={() => onNavigate("home")} 
                  className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700 transition duration-200 group"
                >
                  <svg className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Back to Home
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Replace your simple Register component with this full-featured one:

function Register({ onNavigate = () => {}, onLogin = () => {}, userType = "student" }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const getRoleConfig = () => {
    switch (userType) {
      case "admin":
        return {
          title: "Join as Admin",
          subtitle: "Get enterprise-level platform management access",
          icon: "👑",
          color: "purple",
          bgGradient: "from-purple-600 via-purple-700 to-indigo-800",
          cardGradient: "from-purple-50 to-indigo-50",
          accent: "from-purple-500 to-indigo-600"
        };
      case "student":
        return {
          title: "Student Registration",
          subtitle: "Start posting projects and hiring top freelancers",
          icon: "🎓",
          color: "blue",
          bgGradient: "from-blue-600 via-cyan-600 to-teal-700",
          cardGradient: "from-blue-50 to-cyan-50",
          accent: "from-blue-500 to-cyan-600"
        };
      case "freelancer":
        return {
          title: "Freelancer Signup",
          subtitle: "Discover amazing projects and showcase your expertise",
          icon: "💼",
          color: "emerald",
          bgGradient: "from-emerald-600 via-green-600 to-teal-700",
          cardGradient: "from-emerald-50 to-green-50",
          accent: "from-emerald-500 to-green-600"
        };
      default:
        return {
          title: "Create Account",
          subtitle: "Join our community of creators",
          icon: "🔐",
          color: "slate",
          bgGradient: "from-slate-700 via-slate-800 to-slate-900",
          cardGradient: "from-slate-50 to-gray-50",
          accent: "from-slate-500 to-gray-600"
        };
    }
  };

  const config = getRoleConfig();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill in all required fields");
      setIsLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setIsLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long");
      setIsLoading(false);
      return;
    }

    if (!acceptTerms) {
      setError("Please accept the terms and conditions");
      setIsLoading(false);
      return;
    }

    // Simulate loading
    await new Promise(resolve => setTimeout(resolve, 1200));

    // Simulate successful registration
    const userData = { name, email, role: userType };
    console.log("Register with:", userData);
    
    // Auto-login after registration
    onLogin(userData);
  };

  const getPasswordStrength = (password) => {
    if (password.length === 0) return { strength: 0, label: "", color: "" };
    if (password.length < 4) return { strength: 25, label: "Weak", color: "bg-red-500" };
    if (password.length < 6) return { strength: 50, label: "Fair", color: "bg-yellow-500" };
    if (password.length < 8) return { strength: 75, label: "Good", color: "bg-blue-500" };
    return { strength: 100, label: "Strong", color: "bg-green-500" };
  };

  const passwordStrength = getPasswordStrength(password);

  return (
    <div className={`min-h-screen bg-gradient-to-br ${config.bgGradient} relative overflow-hidden`}>
      {/* Background decoration */}
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 right-10 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-32 left-10 w-48 h-48 bg-white/5 rounded-full blur-2xl"></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative z-10 flex items-center justify-center min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          {/* Header */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl mb-6 relative overflow-hidden">
              <div className={`absolute inset-0 bg-gradient-to-br ${config.accent} opacity-10`}></div>
              <span className="text-3xl relative z-10">{config.icon}</span>
            </div>
            <h2 className="text-4xl font-bold text-white mb-3">{config.title}</h2>
            <p className="text-lg text-white/80">{config.subtitle}</p>
          </div>
          
          {/* Registration Card */}
          <div className="bg-white/95 backdrop-blur-sm py-8 px-6 shadow-2xl rounded-3xl border border-white/20">
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-700 font-medium">{error}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-6">
              <div className="space-y-1">
                <label htmlFor="name" className="block text-sm font-semibold text-gray-800 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-4 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-300 text-gray-900 placeholder-gray-500"
                    required
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                    <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="email" className="block text-sm font-semibold text-gray-800 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    id="email"
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-4 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-300 text-gray-900 placeholder-gray-500"
                    required
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                    <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="password" className="block text-sm font-semibold text-gray-800 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type="password"
                    placeholder="Create a strong password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-4 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-300 text-gray-900 placeholder-gray-500"
                    required
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                    <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                </div>
                {/* Password Strength Indicator */}
                {password && (
                  <div className="mt-2">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-gray-600">Password strength</span>
                      <span className={`text-xs font-medium ${passwordStrength.strength >= 75 ? 'text-green-600' : passwordStrength.strength >= 50 ? 'text-blue-600' : passwordStrength.strength >= 25 ? 'text-yellow-600' : 'text-red-600'}`}>
                        {passwordStrength.label}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-300 ${passwordStrength.color}`}
                        style={{ width: `${passwordStrength.strength}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-800 mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    type="password"
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-4 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-300 text-gray-900 placeholder-gray-500"
                    required
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                    {confirmPassword && (
                      password === confirmPassword ? (
                        <svg className="h-5 w-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <svg className="h-5 w-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* Role Display */}
              <div className={`bg-gradient-to-r ${config.cardGradient} p-5 rounded-xl border border-gray-100`}>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mr-4 shadow-sm">
                    <span className="text-2xl">{config.icon}</span>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 capitalize text-lg">{userType} Account</p>
                    <p className="text-sm text-gray-600">You're creating a {userType} profile</p>
                  </div>
                </div>
              </div>

              {/* Terms and Conditions */}
              <div className="flex items-start">
                <div className="flex items-center h-5">
                  <input
                    id="terms"
                    name="terms"
                    type="checkbox"
                    checked={acceptTerms}
                    onChange={(e) => setAcceptTerms(e.target.checked)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                </div>
                <div className="ml-3 text-sm">
                  <label htmlFor="terms" className="text-gray-600">
                    I agree to the{' '}
                    <button className="font-medium text-blue-600 hover:text-blue-500 transition duration-200">
                      Terms and Conditions
                    </button>
                    {' '}and{' '}
                    <button className="font-medium text-blue-600 hover:text-blue-500 transition duration-200">
                      Privacy Policy
                    </button>
                  </label>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                disabled={isLoading}
                className={`w-full flex justify-center items-center py-4 px-6 border border-transparent rounded-xl shadow-lg text-base font-semibold text-white bg-gradient-to-r ${config.accent} hover:shadow-xl transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none`}
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Creating account...
                  </div>
                ) : (
                  <>
                    <span>Create {userType} Account</span>
                    <svg className="ml-2 -mr-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </>
                )}
              </button>
            </div>

            {/* Social Registration */}
            <div className="mt-8">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500 font-medium">Or sign up with</span>
                </div>
              </div>
              
              <div className="mt-6 grid grid-cols-2 gap-3">
                <button className="w-full inline-flex justify-center py-3 px-4 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 hover:border-gray-300 transition duration-200">
                  <svg className="h-5 w-5" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <span className="ml-2">Google</span>
                </button>
                
                <button className="w-full inline-flex justify-center py-3 px-4 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 hover:border-gray-300 transition duration-200">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  <span className="ml-2">GitHub</span>
                </button>
              </div>
            </div>

            {/* Navigation */}
            <div className="mt-8 space-y-4">
              <div className="text-center">
                <p className="text-sm text-gray-600">
                  Already have an account? 
                  <button 
                    onClick={() => onNavigate("login")} 
                    className="ml-1 font-semibold text-blue-600 hover:text-blue-500 transition duration-200"
                  >
                    Sign in here
                  </button>
                </p>
              </div>

              <div className="text-center">
                <button 
                  onClick={() => onNavigate("home")} 
                  className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700 transition duration-200 group"
                >
                  <svg className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Back to Home
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Replace your simple AdminDashboard component with this full-featured one:

function AdminDashboard({ user = { name: "Admin User" }, onLogout = () => {} }) {
  const [activeSection, setActiveSection] = useState("overview");

  const menuItems = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "users", label: "User Management", icon: "👥" },
    { id: "projects", label: "Project Oversight", icon: "📋" },
    { id: "disputes", label: "Dispute Resolution", icon: "⚖️" },
    { id: "analytics", label: "Analytics", icon: "📈" },
    { id: "settings", label: "Settings", icon: "⚙️" }
  ];

  const stats = [
    { label: "Total Users", value: "1,234", change: "+12%", icon: "👥", color: "blue" },
    { label: "Active Projects", value: "89", change: "+5%", icon: "📋", color: "green" },
    { label: "Pending Disputes", value: "3", change: "-2", icon: "⚖️", color: "yellow" },
    { label: "Monthly Revenue", value: "$12.5K", change: "+18%", icon: "💰", color: "purple" }
  ];

  const recentActivities = [
    { action: "New user registered", user: "john.doe@example.com", time: "2 minutes ago", type: "user" },
    { action: "Project completed", project: "Website Redesign", time: "15 minutes ago", type: "project" },
    { action: "Dispute resolved", case: "Payment Issue #1234", time: "1 hour ago", type: "dispute" },
    { action: "New freelancer verified", user: "jane.designer@example.com", time: "2 hours ago", type: "user" }
  ];

  const pendingActions = [
    { title: "User Verification Pending", count: 12, urgency: "medium", icon: "👤" },
    { title: "Projects Awaiting Approval", count: 5, urgency: "high", icon: "📋" },
    { title: "Payment Disputes", count: 3, urgency: "high", icon: "💳" },
    { title: "Policy Violations Reported", count: 2, urgency: "medium", icon: "⚠️" }
  ];

  const systemHealth = [
    { metric: "Server Uptime", value: "99.9%", status: "excellent", icon: "🟢" },
    { metric: "Response Time", value: "142ms", status: "good", icon: "🟡" },
    { metric: "Error Rate", value: "0.02%", status: "excellent", icon: "🟢" },
    { metric: "Active Sessions", value: "234", status: "normal", icon: "🔵" }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: { bg: "from-blue-500 to-cyan-600", light: "bg-blue-100", text: "text-blue-600", border: "border-blue-200" },
      green: { bg: "from-emerald-500 to-green-600", light: "bg-green-100", text: "text-green-600", border: "border-green-200" },
      yellow: { bg: "from-yellow-500 to-orange-600", light: "bg-yellow-100", text: "text-yellow-600", border: "border-yellow-200" },
      purple: { bg: "from-purple-500 to-indigo-600", light: "bg-purple-100", text: "text-purple-600", border: "border-purple-200" }
    };
    return colors[color] || colors.blue;
  };

  const getUrgencyColor = (urgency) => {
    const colors = {
      high: "bg-red-500/20 text-red-400 border-red-500/30",
      medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
      low: "bg-green-500/20 text-green-400 border-green-500/30"
    };
    return colors[urgency] || colors.low;
  };

  const getStatusColor = (status) => {
    const colors = {
      excellent: "text-green-400",
      good: "text-yellow-400",
      normal: "text-blue-400",
      poor: "text-red-400"
    };
    return colors[status] || colors.normal;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 right-10 w-32 h-32 bg-purple-500/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-32 left-10 w-48 h-48 bg-blue-500/5 rounded-full blur-2xl"></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 flex h-screen">
        {/* Sidebar */}
        <div className="w-64 bg-white/10 backdrop-blur-xl border-r border-white/20">
          <div className="p-6">
            {/* Logo */}
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-2xl">👑</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Admin Portal</h1>
                <p className="text-sm text-white/60">Platform Management</p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                    activeSection === item.id
                      ? "bg-white/20 text-white shadow-lg"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* User Profile */}
          <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-white/20">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                <span className="text-lg">👤</span>
              </div>
              <div className="flex-1">
                <p className="text-white font-medium text-sm">{user.name}</p>
                <p className="text-white/60 text-xs">Administrator</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="w-full bg-red-500/20 text-red-300 border border-red-500/30 px-4 py-2 rounded-lg hover:bg-red-500/30 transition duration-200 flex items-center justify-center space-x-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          <div className="p-8">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-white mb-2">Welcome back, {user.name}</h1>
                  <p className="text-white/70">Here's what's happening with your platform today</p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2 border border-white/20">
                    <div className="text-white/60 text-xs">Last updated</div>
                    <div className="text-white text-sm font-medium">Just now</div>
                  </div>
                  <button className="bg-purple-500/20 text-purple-300 border border-purple-500/30 px-4 py-2 rounded-lg hover:bg-purple-500/30 transition duration-200">
                    Refresh Data
                  </button>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => {
                const colors = getColorClasses(stat.color);
                return (
                  <div key={index} className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 bg-gradient-to-r ${colors.bg} rounded-xl flex items-center justify-center shadow-lg`}>
                        <span className="text-2xl">{stat.icon}</span>
                      </div>
                      <div className="text-green-400 text-sm font-medium">
                        {stat.change}
                      </div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                      <div className="text-white/60 text-sm">{stat.label}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Content based on active section */}
            {activeSection === "overview" && (
              <div className="space-y-8">
                {/* Pending Actions Alert */}
                <div className="bg-gradient-to-r from-red-500/10 to-orange-500/10 backdrop-blur-xl rounded-2xl p-6 border border-red-500/20">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-8 h-8 bg-red-500/20 rounded-full flex items-center justify-center">
                      <span className="text-red-400">⚠️</span>
                    </div>
                    <h3 className="text-xl font-bold text-white">Actions Required</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {pendingActions.map((action, index) => (
                      <div key={index} className="bg-white/5 rounded-xl p-4 hover:bg-white/10 transition-all duration-300 cursor-pointer">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-2xl">{action.icon}</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getUrgencyColor(action.urgency)}`}>
                            {action.urgency}
                          </span>
                        </div>
                        <div className="text-white font-medium text-sm mb-1">{action.title}</div>
                        <div className="text-white/60 text-xs">{action.count} pending</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Recent Activity */}
                  <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                    <h3 className="text-xl font-bold text-white mb-6">Recent Activity</h3>
                    <div className="space-y-4">
                      {recentActivities.map((activity, index) => (
                        <div key={index} className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            activity.type === 'user' ? 'bg-blue-500/20 text-blue-400' :
                            activity.type === 'project' ? 'bg-green-500/20 text-green-400' :
                            'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {activity.type === 'user' ? '👤' : activity.type === 'project' ? '📋' : '⚖️'}
                          </div>
                          <div className="flex-1">
                            <p className="text-white font-medium">{activity.action}</p>
                            <p className="text-white/60 text-sm">{activity.user || activity.project || activity.case}</p>
                          </div>
                          <div className="text-white/40 text-xs">{activity.time}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* System Health */}
                  <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                    <h3 className="text-xl font-bold text-white mb-6">System Health</h3>
                    <div className="space-y-4">
                      {systemHealth.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                          <div className="flex items-center space-x-3">
                            <span className="text-lg">{item.icon}</span>
                            <div>
                              <p className="text-white font-medium">{item.metric}</p>
                              <p className={`text-sm ${getStatusColor(item.status)} capitalize`}>{item.status}</p>
                            </div>
                          </div>
                          <div className="text-white font-bold text-lg">{item.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                  <h3 className="text-xl font-bold text-white mb-6">Quick Actions</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <button 
                      onClick={() => setActiveSection("users")}
                      className="bg-gradient-to-r from-blue-500 to-cyan-600 text-white p-4 rounded-xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 flex items-center space-x-3"
                    >
                      <span className="text-2xl">👥</span>
                      <div className="text-left">
                        <div className="font-semibold">Manage Users</div>
                        <div className="text-sm opacity-80">View and edit user accounts</div>
                      </div>
                    </button>
                    <button 
                      onClick={() => setActiveSection("projects")}
                      className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-4 rounded-xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 flex items-center space-x-3"
                    >
                      <span className="text-2xl">📋</span>
                      <div className="text-left">
                        <div className="font-semibold">Review Projects</div>
                        <div className="text-sm opacity-80">Monitor project progress</div>
                      </div>
                    </button>
                    <button 
                      onClick={() => setActiveSection("disputes")}
                      className="bg-gradient-to-r from-yellow-500 to-orange-600 text-white p-4 rounded-xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 flex items-center space-x-3"
                    >
                      <span className="text-2xl">⚖️</span>
                      <div className="text-left">
                        <div className="font-semibold">Handle Disputes</div>
                        <div className="text-sm opacity-80">Resolve platform conflicts</div>
                      </div>
                    </button>
                    <button 
                      onClick={() => setActiveSection("analytics")}
                      className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white p-4 rounded-xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 flex items-center space-x-3"
                    >
                      <span className="text-2xl">📊</span>
                      <div className="text-left">
                        <div className="font-semibold">View Analytics</div>
                        <div className="text-sm opacity-80">Platform performance insights</div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Other sections would render different content */}
            {activeSection !== "overview" && (
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 text-center">
                <div className="text-6xl mb-4">🚧</div>
                <h3 className="text-2xl font-bold text-white mb-4 capitalize">{activeSection} Section</h3>
                <p className="text-white/70">This section is under development. Select different menu items to see the overview.</p>
                <button 
                  onClick={() => setActiveSection("overview")}
                  className="mt-6 bg-purple-500/20 text-purple-300 border border-purple-500/30 px-6 py-2 rounded-lg hover:bg-purple-500/30 transition duration-200"
                >
                  Back to Overview
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
// Replace your simple StudentDashboard component with this full-featured one:

function StudentDashboard({ user = { name: "John Student" }, onLogout = () => {} }) {
  const [activeSection, setActiveSection] = useState("overview");

  const menuItems = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "post", label: "Post Project", icon: "📝" },
    { id: "projects", label: "My Projects", icon: "📋" },
    { id: "proposals", label: "Proposals", icon: "📄" },
    { id: "messages", label: "Messages", icon: "💬" },
    { id: "payments", label: "Payments", icon: "💳" },
    { id: "reviews", label: "Reviews", icon: "⭐" }
  ];

  const stats = [
    { label: "Active Projects", value: "5", change: "+2", icon: "📋", color: "blue" },
    { label: "Total Proposals", value: "23", change: "+7", icon: "📄", color: "cyan" },
    { label: "Completed Projects", value: "12", change: "+3", icon: "✅", color: "green" },
    { label: "Total Spent", value: "$8,400", change: "+$1.2K", icon: "💰", color: "purple" }
  ];

  const myProjects = [
    { title: "E-commerce Website Development", status: "in_progress", freelancer: "Alex Developer", budget: "$2,800", progress: 75, category: "development" },
    { title: "Brand Logo Design", status: "review", freelancer: "Sarah Designer", budget: "$450", progress: 100, category: "design" },
    { title: "Content Writing for Blog", status: "active", freelancer: "Mike Writer", budget: "$600", progress: 30, category: "writing" },
    { title: "Mobile App Prototype", status: "completed", freelancer: "Emma Designer", budget: "$1,200", progress: 100, category: "design" }
  ];

  const recentProposals = [
    { project: "WordPress Plugin Development", freelancer: "John Coder", proposal: "$800", rating: 4.9, submitted: "2h ago" },
    { project: "Social Media Graphics", freelancer: "Lisa Artist", proposal: "$350", rating: 4.8, submitted: "5h ago" },
    { project: "SEO Optimization", freelancer: "Mark SEO", proposal: "$600", rating: 4.7, submitted: "1d ago" },
    { project: "Video Editing", freelancer: "Tom Editor", proposal: "$450", rating: 4.9, submitted: "2d ago" }
  ];

  const messages = [
    { from: "Alex Developer", preview: "I've completed the homepage design...", time: "10m ago", unread: true, project: "E-commerce Website" },
    { from: "Sarah Designer", preview: "Please review the latest logo variations", time: "1h ago", unread: true, project: "Brand Logo" },
    { from: "Mike Writer", preview: "First draft of the blog posts ready", time: "3h ago", unread: false, project: "Content Writing" },
    { from: "Emma Designer", preview: "Final files delivered successfully", time: "1d ago", unread: false, project: "Mobile App" }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: { bg: "from-blue-500 to-cyan-600", light: "bg-blue-100", text: "text-blue-600" },
      cyan: { bg: "from-cyan-500 to-blue-600", light: "bg-cyan-100", text: "text-cyan-600" },
      green: { bg: "from-green-500 to-emerald-600", light: "bg-green-100", text: "text-green-600" },
      purple: { bg: "from-purple-500 to-indigo-600", light: "bg-purple-100", text: "text-purple-600" }
    };
    return colors[color] || colors.blue;
  };

  const getStatusColor = (status) => {
    const colors = {
      in_progress: "bg-blue-500/20 text-blue-400 border-blue-500/30",
      review: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
      active: "bg-green-500/20 text-green-400 border-green-500/30",
      completed: "bg-gray-500/20 text-gray-400 border-gray-500/30"
    };
    return colors[status] || colors.active;
  };

  const getStatusLabel = (status) => {
    const labels = {
      in_progress: "In Progress",
      review: "In Review",
      active: "Active",
      completed: "Completed"
    };
    return labels[status] || status;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-cyan-900 to-teal-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 right-10 w-32 h-32 bg-blue-500/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-32 left-10 w-48 h-48 bg-cyan-500/5 rounded-full blur-2xl"></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-teal-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 flex h-screen">
        {/* Sidebar */}
        <div className="w-64 bg-white/10 backdrop-blur-xl border-r border-white/20">
          <div className="p-6">
            {/* Logo */}
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-2xl">🎓</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Student Hub</h1>
                <p className="text-sm text-white/60">Project Management</p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                    activeSection === item.id
                      ? "bg-white/20 text-white shadow-lg"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* User Profile */}
          <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-white/20">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full flex items-center justify-center">
                <span className="text-lg">👤</span>
              </div>
              <div className="flex-1">
                <p className="text-white font-medium text-sm">{user.name}</p>
                <p className="text-white/60 text-xs">Student</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="w-full bg-red-500/20 text-red-300 border border-red-500/30 px-4 py-2 rounded-lg hover:bg-red-500/30 transition duration-200 flex items-center justify-center space-x-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          <div className="p-8">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-white mb-2">Welcome back, {user.name}</h1>
                  <p className="text-white/70">Let's manage your projects and find amazing talent</p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2 border border-white/20">
                    <div className="text-white/60 text-xs">Account Balance</div>
                    <div className="text-white text-sm font-medium">$2,450</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => {
                const colors = getColorClasses(stat.color);
                return (
                  <div key={index} className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 bg-gradient-to-r ${colors.bg} rounded-xl flex items-center justify-center shadow-lg`}>
                        <span className="text-2xl">{stat.icon}</span>
                      </div>
                      <div className="text-green-400 text-sm font-medium">
                        {stat.change}
                      </div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                      <div className="text-white/60 text-sm">{stat.label}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Content based on active section */}
            {activeSection === "overview" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* My Projects */}
                <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                  <h3 className="text-xl font-bold text-white mb-6">My Projects</h3>
                  <div className="space-y-4">
                    {myProjects.map((project, index) => (
                      <div key={index} className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          project.category === 'development' ? 'bg-blue-500/20 text-blue-400' :
                          project.category === 'design' ? 'bg-purple-500/20 text-purple-400' :
                          'bg-green-500/20 text-green-400'
                        }`}>
                          {project.category === 'development' ? '💻' : project.category === 'design' ? '🎨' : '✍️'}
                        </div>
                        <div className="flex-1">
                          <p className="text-white font-medium">{project.title}</p>
                          <p className="text-white/60 text-sm">{project.freelancer} • {project.budget}</p>
                          <div className="w-full bg-white/10 rounded-full h-2 mt-2">
                            <div 
                              className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${project.progress}%` }}
                            ></div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)}`}>
                            {getStatusLabel(project.status)}
                          </div>
                          <div className="text-white/40 text-xs mt-1">{project.progress}% done</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Proposals */}
                <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                  <h3 className="text-xl font-bold text-white mb-6">Recent Proposals</h3>
                  <div className="space-y-4">
                    {recentProposals.map((proposal, index) => (
                      <div key={index} className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl">
                        <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full flex items-center justify-center">
                          <span className="text-lg">📄</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-white font-medium">{proposal.freelancer}</p>
                          <p className="text-white/60 text-sm">{proposal.project}</p>
                          <div className="flex items-center mt-1">
                            <span className="text-yellow-400 text-xs mr-1">⭐</span>
                            <span className="text-white/60 text-xs">{proposal.rating}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-white font-medium">{proposal.proposal}</div>
                          <div className="text-white/40 text-xs">{proposal.submitted}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Messages Section for Overview */}
            {activeSection === "overview" && (
              <div className="mt-8 bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                <h3 className="text-xl font-bold text-white mb-6">Recent Messages</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {messages.map((message, index) => (
                    <div key={index} className={`flex items-center space-x-4 p-4 rounded-xl ${message.unread ? 'bg-blue-500/10' : 'bg-white/5'}`}>
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full flex items-center justify-center">
                        <span className="text-lg">💬</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-white font-medium">{message.from}</p>
                        <p className="text-white/60 text-sm truncate">{message.preview}</p>
                        <p className="text-blue-400 text-xs">{message.project}</p>
                      </div>
                      <div className="text-right">
                        {message.unread && (
                          <div className="w-2 h-2 bg-blue-400 rounded-full mb-1"></div>
                        )}
                        <div className="text-white/40 text-xs">{message.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Actions for Overview */}
            {activeSection === "overview" && (
              <div className="mt-8">
                <h3 className="text-xl font-bold text-white mb-6">Quick Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <button 
                    onClick={() => setActiveSection("post")}
                    className="bg-gradient-to-r from-blue-500 to-cyan-600 text-white p-6 rounded-2xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 text-left"
                  >
                    <div className="text-3xl mb-3">📝</div>
                    <div className="font-semibold text-lg">Post New Project</div>
                    <div className="text-sm opacity-80">Find the perfect freelancer</div>
                  </button>
                  <button 
                    onClick={() => setActiveSection("projects")}
                    className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-6 rounded-2xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 text-left"
                  >
                    <div className="text-3xl mb-3">📋</div>
                    <div className="font-semibold text-lg">Manage Projects</div>
                    <div className="text-sm opacity-80">Track progress and deliverables</div>
                  </button>
                  <button 
                    onClick={() => setActiveSection("messages")}
                    className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white p-6 rounded-2xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 text-left"
                  >
                    <div className="text-3xl mb-3">💬</div>
                    <div className="font-semibold text-lg">View Messages</div>
                    <div className="text-sm opacity-80">Communicate with freelancers</div>
                  </button>
                </div>
              </div>
            )}

            {/* Other sections would render different content */}
            {activeSection !== "overview" && (
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 text-center">
                <div className="text-6xl mb-4">🚧</div>
                <h3 className="text-2xl font-bold text-white mb-4 capitalize">{activeSection} Section</h3>
                <p className="text-white/70">This section is under development. Select different menu items to see the overview.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Replace your simple FreelancerDashboard component with this full-featured one:

function FreelancerDashboard({ user = { name: "Jane Freelancer" }, onLogout = () => {} }) {
  const [activeSection, setActiveSection] = useState("overview");

  const menuItems = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "projects", label: "Browse Projects", icon: "🔍" },
    { id: "bids", label: "My Bids", icon: "📋" },
    { id: "active", label: "Active Projects", icon: "⚡" },
    { id: "messages", label: "Messages", icon: "💬" },
    { id: "earnings", label: "Earnings", icon: "💰" },
    { id: "profile", label: "Profile", icon: "👤" }
  ];

  const stats = [
    { label: "Active Bids", value: "12", change: "+3", icon: "📋", color: "emerald" },
    { label: "Won Projects", value: "8", change: "+2", icon: "🏆", color: "blue" },
    { label: "This Month Earnings", value: "$3,450", change: "+15%", icon: "💰", color: "green" },
    { label: "Success Rate", value: "85%", change: "+5%", icon: "📈", color: "purple" }
  ];

  const recentProjects = [
    { title: "E-commerce Website", client: "Tech Startup Inc", budget: "$2,500", deadline: "5 days", status: "active", type: "development", urgency: "high" },
    { title: "Logo Design", client: "Small Business Co", budget: "$300", deadline: "2 days", status: "pending", type: "design", urgency: "medium" },
    { title: "Content Writing", client: "Marketing Agency", budget: "$800", deadline: "1 week", status: "bidding", type: "writing", urgency: "low" },
    { title: "Mobile App UI", client: "FinTech Startup", budget: "$1,200", deadline: "3 days", status: "completed", type: "design", urgency: "medium" }
  ];

  const messages = [
    { from: "Tech Startup Inc", preview: "Great work on the homepage design...", time: "2m ago", unread: true, project: "E-commerce Website" },
    { from: "Small Business Co", preview: "Can we schedule a call to discuss...", time: "1h ago", unread: true, project: "Logo Design" },
    { from: "Marketing Agency", preview: "The content looks perfect, thank you!", time: "3h ago", unread: false, project: "Content Writing" },
    { from: "FinTech Startup", preview: "Payment has been released...", time: "1d ago", unread: false, project: "Mobile App UI" }
  ];

  const availableProjects = [
    { title: "React Dashboard Development", client: "TechCorp", budget: "$1,800", bids: 12, timeLeft: "3 days", skills: ["React", "Node.js", "MongoDB"] },
    { title: "Brand Identity Package", client: "StartupXYZ", budget: "$750", bids: 8, timeLeft: "5 days", skills: ["Logo Design", "Branding", "Illustrator"] },
    { title: "SEO Content Writing", client: "Digital Agency", budget: "$400", bids: 15, timeLeft: "2 days", skills: ["SEO", "Content Writing", "Research"] },
    { title: "Mobile App Wireframes", client: "AppCo", budget: "$650", bids: 6, timeLeft: "4 days", skills: ["UI/UX", "Figma", "Mobile Design"] }
  ];

  const getColorClasses = (color) => {
    const colors = {
      emerald: { bg: "from-emerald-500 to-green-600", light: "bg-emerald-100", text: "text-emerald-600" },
      blue: { bg: "from-blue-500 to-cyan-600", light: "bg-blue-100", text: "text-blue-600" },
      green: { bg: "from-green-500 to-emerald-600", light: "bg-green-100", text: "text-green-600" },
      purple: { bg: "from-purple-500 to-indigo-600", light: "bg-purple-100", text: "text-purple-600" }
    };
    return colors[color] || colors.emerald;
  };

  const getStatusColor = (status) => {
    const colors = {
      active: "bg-green-500/20 text-green-400 border-green-500/30",
      pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
      bidding: "bg-blue-500/20 text-blue-400 border-blue-500/30",
      completed: "bg-gray-500/20 text-gray-400 border-gray-500/30"
    };
    return colors[status] || colors.pending;
  };

  const getUrgencyColor = (urgency) => {
    const colors = {
      high: "bg-red-500/10 border-l-red-500",
      medium: "bg-yellow-500/10 border-l-yellow-500",
      low: "bg-green-500/10 border-l-green-500"
    };
    return colors[urgency] || colors.medium;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-green-900 to-teal-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 right-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-32 left-10 w-48 h-48 bg-green-500/5 rounded-full blur-2xl"></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-teal-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 flex h-screen">
        {/* Sidebar */}
        <div className="w-64 bg-white/10 backdrop-blur-xl border-r border-white/20">
          <div className="p-6">
            {/* Logo */}
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-2xl">💼</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Freelancer Hub</h1>
                <p className="text-sm text-white/60">Your Creative Space</p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                    activeSection === item.id
                      ? "bg-white/20 text-white shadow-lg"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                  {/* Notification badges */}
                  {item.id === "messages" && (
                    <div className="ml-auto w-2 h-2 bg-emerald-400 rounded-full"></div>
                  )}
                  {item.id === "bids" && (
                    <div className="ml-auto bg-emerald-500/20 text-emerald-400 text-xs px-2 py-1 rounded-full">12</div>
                  )}
                </button>
              ))}
            </nav>
          </div>

          {/* User Profile */}
          <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-white/20">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-emerald-400 to-green-400 rounded-full flex items-center justify-center">
                <span className="text-lg">👤</span>
              </div>
              <div className="flex-1">
                <p className="text-white font-medium text-sm">{user.name}</p>
                <div className="flex items-center space-x-1">
                  <span className="text-yellow-400 text-xs">⭐</span>
                  <span className="text-white/60 text-xs">4.9 (127 reviews)</span>
                </div>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="w-full bg-red-500/20 text-red-300 border border-red-500/30 px-4 py-2 rounded-lg hover:bg-red-500/30 transition duration-200 flex items-center justify-center space-x-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          <div className="p-8">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-white mb-2">Welcome back, {user.name}</h1>
                  <p className="text-white/70">Ready to take on some amazing projects today?</p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2 border border-white/20">
                    <div className="text-white/60 text-xs">Profile Completion</div>
                    <div className="text-white text-sm font-medium">92%</div>
                  </div>
                  <button className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-4 py-2 rounded-lg hover:bg-emerald-500/30 transition duration-200">
                    Complete Profile
                  </button>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => {
                const colors = getColorClasses(stat.color);
                return (
                  <div key={index} className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 bg-gradient-to-r ${colors.bg} rounded-xl flex items-center justify-center shadow-lg`}>
                        <span className="text-2xl">{stat.icon}</span>
                      </div>
                      <div className="text-green-400 text-sm font-medium">
                        {stat.change}
                      </div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                      <div className="text-white/60 text-sm">{stat.label}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Content based on active section */}
            {activeSection === "overview" && (
              <div className="space-y-8">
                {/* Urgent Projects Alert */}
                <div className="bg-gradient-to-r from-red-500/10 to-orange-500/10 backdrop-blur-xl rounded-2xl p-6 border border-red-500/20">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-8 h-8 bg-red-500/20 rounded-full flex items-center justify-center">
                      <span className="text-red-400">⚠️</span>
                    </div>
                    <h3 className="text-xl font-bold text-white">Urgent Projects</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {recentProjects.filter(p => p.urgency === 'high').map((project, index) => (
                      <div key={index} className={`p-4 rounded-xl border-l-4 ${getUrgencyColor(project.urgency)} bg-white/5`}>
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="text-white font-medium">{project.title}</h4>
                          <span className="text-red-400 text-xs">HIGH PRIORITY</span>
                        </div>
                        <p className="text-white/60 text-sm">{project.client} • {project.budget}</p>
                        <p className="text-red-400 text-xs mt-1">Deadline: {project.deadline}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Recent Projects */}
                  <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                    <h3 className="text-xl font-bold text-white mb-6">Recent Projects</h3>
                    <div className="space-y-4">
                      {recentProjects.map((project, index) => (
                        <div key={index} className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            project.type === 'development' ? 'bg-blue-500/20 text-blue-400' :
                            project.type === 'design' ? 'bg-purple-500/20 text-purple-400' :
                            'bg-green-500/20 text-green-400'
                          }`}>
                            {project.type === 'development' ? '💻' : project.type === 'design' ? '🎨' : '✍️'}
                          </div>
                          <div className="flex-1">
                            <p className="text-white font-medium">{project.title}</p>
                            <p className="text-white/60 text-sm">{project.client} • {project.budget}</p>
                          </div>
                          <div className="text-right">
                            <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)} capitalize`}>
                              {project.status}
                            </div>
                            <div className="text-white/40 text-xs mt-1">{project.deadline}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                    <h3 className="text-xl font-bold text-white mb-6">Recent Messages</h3>
                    <div className="space-y-4">
                      {messages.map((message, index) => (
                        <div key={index} className={`flex items-center space-x-4 p-4 rounded-xl ${message.unread ? 'bg-emerald-500/10' : 'bg-white/5'} hover:bg-white/10 transition-all duration-300`}>
                          <div className="w-10 h-10 bg-gradient-to-r from-emerald-400 to-green-400 rounded-full flex items-center justify-center">
                            <span className="text-lg">💬</span>
                          </div>
                          <div className="flex-1">
                            <p className="text-white font-medium">{message.from}</p>
                            <p className="text-white/60 text-sm truncate">{message.preview}</p>
                            <p className="text-emerald-400 text-xs">{message.project}</p>
                          </div>
                          <div className="text-right">
                            {message.unread && (
                              <div className="w-2 h-2 bg-emerald-400 rounded-full mb-1"></div>
                            )}
                            <div className="text-white/40 text-xs">{message.time}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Available Projects */}
                <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                  <h3 className="text-xl font-bold text-white mb-6">New Projects You Might Like</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {availableProjects.map((project, index) => (
                      <div key={index} className="bg-white/5 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 border border-white/10">
                        <div className="flex justify-between items-start mb-4">
                          <h4 className="text-white font-bold text-lg">{project.title}</h4>
                          <span className="text-emerald-400 font-bold">{project.budget}</span>
                        </div>
                        <p className="text-white/60 text-sm mb-4">by {project.client}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.skills.map((skill, skillIndex) => (
                            <span key={skillIndex} className="bg-emerald-500/20 text-emerald-300 px-2 py-1 rounded-full text-xs">
                              {skill}
                            </span>
                          ))}
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="text-white/40 text-xs">
                            {project.bids} bids • {project.timeLeft} left
                          </div>
                          <button className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-4 py-2 rounded-lg hover:bg-emerald-500/30 transition duration-200 text-sm">
                            Submit Proposal
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <button 
                    onClick={() => setActiveSection("projects")}
                    className="bg-gradient-to-r from-emerald-500 to-green-600 text-white p-6 rounded-2xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 text-left"
                  >
                    <div className="text-3xl mb-3">🔍</div>
                    <div className="font-semibold text-lg">Browse Projects</div>
                    <div className="text-sm opacity-80">Find new opportunities</div>
                  </button>
                  <button 
                    onClick={() => setActiveSection("bids")}
                    className="bg-gradient-to-r from-blue-500 to-cyan-600 text-white p-6 rounded-2xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 text-left"
                  >
                    <div className="text-3xl mb-3">📋</div>
                    <div className="font-semibold text-lg">My Bids</div>
                    <div className="text-sm opacity-80">Track your proposals</div>
                  </button>
                  <button 
                    onClick={() => setActiveSection("profile")}
                    className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white p-6 rounded-2xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 text-left"
                  >
                    <div className="text-3xl mb-3">👤</div>
                    <div className="font-semibold text-lg">Update Profile</div>
                    <div className="text-sm opacity-80">Enhance your visibility</div>
                  </button>
                </div>
              </div>
            )}

            {/* Other sections would render different content */}
            {activeSection !== "overview" && (
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 text-center">
                <div className="text-6xl mb-4">🚧</div>
                <h3 className="text-2xl font-bold text-white mb-4 capitalize">{activeSection} Section</h3>
                <p className="text-white/70">This section is under development. Select different menu items to see the overview.</p>
                <button 
                  onClick={() => setActiveSection("overview")}
                  className="mt-6 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-6 py-2 rounded-lg hover:bg-emerald-500/30 transition duration-200"
                >
                  Back to Overview
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [user, setUser] = useState(null);
  const [selectedUserType, setSelectedUserType] = useState("");

  const handleLogin = (userData) => {
    setUser(userData);
    // Redirect to appropriate dashboard based on role
    switch (userData.role) {
      case "admin":
        setCurrentPage("admin-dashboard");
        break;
      case "student":
        setCurrentPage("student-dashboard");
        break;
      case "freelancer":
        setCurrentPage("freelancer-dashboard");
        break;
      default:
        setCurrentPage("home");
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage("home");
  };

  const renderPage = () => {
    switch (currentPage) {
      case "login":
        return <Login onNavigate={setCurrentPage} onLogin={handleLogin} userType={selectedUserType} />;
      case "register":
        return <Register onNavigate={setCurrentPage} onLogin={handleLogin} userType={selectedUserType} />;
      case "admin-dashboard":
        return <AdminDashboard user={user} onLogout={handleLogout} />;
      case "student-dashboard":
        return <StudentDashboard user={user} onLogout={handleLogout} />;
      case "freelancer-dashboard":
        return <FreelancerDashboard user={user} onLogout={handleLogout} />;
      default:
        return (
          <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0">
              <div className="absolute top-0 left-0 w-full h-full">
                <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl animate-pulse delay-2000 transform -translate-x-1/2 -translate-y-1/2"></div>
              </div>
            </div>

            {/* Header */}
            <header className="relative z-10 bg-white/10 backdrop-blur-md border-b border-white/20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                        🚀 GigCampus
                      </h1>
                    </div>
                  </div>
                  <nav className="hidden md:flex space-x-8">
                    <a href="#features" className="text-white/80 hover:text-white transition duration-200 font-medium">Features</a>
                    <a href="#about" className="text-white/80 hover:text-white transition duration-200 font-medium">About</a>
                    <a href="#contact" className="text-white/80 hover:text-white transition duration-200 font-medium">Contact</a>
                  </nav>
                </div>
              </div>
            </header>

            {/* Hero Section */}
            <main className="relative z-10 max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                <div className="mb-8">
                  <div className="inline-flex items-center justify-center w-24 h-24 bg-white/10 backdrop-blur-sm rounded-3xl mb-6">
                    <span className="text-5xl">🎯</span>
                  </div>
                </div>
                <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                  Your Campus
                  <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                    Marketplace
                  </span>
                </h1>
                <p className="text-xl text-white/80 mb-12 max-w-3xl mx-auto leading-relaxed">
                  Connect students with freelancers. Post projects, find opportunities, and build your future together in our thriving digital ecosystem.
                </p>
              </div>

              {/* User Type Selection */}
              <div className="max-w-5xl mx-auto">
                <h2 className="text-3xl font-bold text-center text-white mb-12">Choose Your Journey</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                  {/* Student Card */}
                  <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl p-8 hover:bg-white/15 transition duration-300 border border-white/20 hover:border-blue-400/50 hover:shadow-blue-500/20 group hover:-translate-y-2 transform">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition duration-300">
                        <span className="text-4xl">🎓</span>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-4">Student</h3>
                      <p className="text-white/80 mb-8 leading-relaxed">Post projects and hire talented freelancers to help with your assignments and creative endeavors.</p>
                      <div className="space-y-4">
                        <button
                          onClick={() => {
                            setSelectedUserType("student");
                            setCurrentPage("login");
                          }}
                          className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 text-white py-4 px-6 rounded-xl hover:from-blue-600 hover:to-cyan-700 transition duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                        >
                          Student Login
                        </button>
                        <button
                          onClick={() => {
                            setSelectedUserType("student");
                            setCurrentPage("register");
                          }}
                          className="w-full border-2 border-blue-400 text-blue-400 py-4 px-6 rounded-xl hover:bg-blue-400/10 hover:border-blue-300 transition duration-300 font-semibold backdrop-blur-sm"
                        >
                          Student Sign Up
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Admin Card */}
                  <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl p-8 hover:bg-white/15 transition duration-300 border border-white/20 hover:border-purple-400/50 hover:shadow-purple-500/20 group hover:-translate-y-2 transform">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition duration-300">
                        <span className="text-4xl">👑</span>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-4">Admin</h3>
                      <p className="text-white/80 mb-8 leading-relaxed">Manage users, projects, and resolve disputes to maintain platform integrity and excellence.</p>
                      <div className="space-y-4">
                        <button
                          onClick={() => {
                            setSelectedUserType("admin");
                            setCurrentPage("login");
                          }}
                          className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white py-4 px-6 rounded-xl hover:from-purple-600 hover:to-pink-700 transition duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                        >
                          Admin Login
                        </button>
                        <button
                          onClick={() => {
                            setSelectedUserType("admin");
                            setCurrentPage("register");
                          }}
                          className="w-full border-2 border-purple-400 text-purple-400 py-4 px-6 rounded-xl hover:bg-purple-400/10 hover:border-purple-300 transition duration-300 font-semibold backdrop-blur-sm"
                        >
                          Admin Sign Up
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Freelancer Card */}
                  <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl p-8 hover:bg-white/15 transition duration-300 border border-white/20 hover:border-emerald-400/50 hover:shadow-emerald-500/20 group hover:-translate-y-2 transform">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-green-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition duration-300">
                        <span className="text-4xl">💼</span>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-4">Freelancer</h3>
                      <p className="text-white/80 mb-8 leading-relaxed">Find projects, showcase your skills, and earn money by completing tasks for ambitious students.</p>
                      <div className="space-y-4">
                        <button
                          onClick={() => {
                            setSelectedUserType("freelancer");
                            setCurrentPage("login");
                          }}
                          className="w-full bg-gradient-to-r from-emerald-500 to-green-600 text-white py-4 px-6 rounded-xl hover:from-emerald-600 hover:to-green-700 transition duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                        >
                          Freelancer Login
                        </button>
                        <button
                          onClick={() => {
                            setSelectedUserType("freelancer");
                            setCurrentPage("register");
                          }}
                          className="w-full border-2 border-emerald-400 text-emerald-400 py-4 px-6 rounded-xl hover:bg-emerald-400/10 hover:border-emerald-300 transition duration-300 font-semibold backdrop-blur-sm"
                        >
                          Freelancer Sign Up
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stats Section */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
                  <div className="text-center bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                    <div className="text-3xl font-bold text-white mb-2">1000+</div>
                    <div className="text-white/70 font-medium">Active Users</div>
                  </div>
                  <div className="text-center bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                    <div className="text-3xl font-bold text-white mb-2">500+</div>
                    <div className="text-white/70 font-medium">Projects Completed</div>
                  </div>
                  <div className="text-center bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                    <div className="text-3xl font-bold text-white mb-2">50+</div>
                    <div className="text-white/70 font-medium">Universities</div>
                  </div>
                  <div className="text-center bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                    <div className="text-3xl font-bold text-white mb-2">98%</div>
                    <div className="text-white/70 font-medium">Satisfaction Rate</div>
                  </div>
                </div>

                {/* Features Section */}
                <div className="bg-white/5 backdrop-blur-md rounded-3xl shadow-2xl p-10 border border-white/20">
                  <h2 className="text-3xl font-bold text-center text-white mb-12">Why Choose GigCampus?</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    <div className="text-center group">
                      <div className="w-20 h-20 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition duration-300">
                        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-4">Lightning Fast</h3>
                      <p className="text-white/80 leading-relaxed">Quick project posting and secure payment processing with instant notifications</p>
                    </div>
                    <div className="text-center group">
                      <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition duration-300">
                        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-4">Trusted Network</h3>
                      <p className="text-white/80 leading-relaxed">Verified students and freelancers from top universities worldwide</p>
                    </div>
                    <div className="text-center group">
                      <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-green-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition duration-300">
                        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-4">Quality Assured</h3>
                      <p className="text-white/80 leading-relaxed">Admin oversight and rating system ensures exceptional work quality</p>
                    </div>
                  </div>
                </div>
              </div>
            </main>

            {/* Footer */}
            <footer className="relative z-10 bg-black/20 backdrop-blur-md text-white py-16 mt-16 border-t border-white/10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                  <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">🚀 GigCampus</h3>
                  <p className="text-white/80 mb-8 text-lg">Your Campus Marketplace for Projects & Opportunities</p>
                  <div className="flex justify-center space-x-8 mb-8">
                    <a href="#" className="text-white/60 hover:text-white transition duration-200">Privacy Policy</a>
                    <a href="#" className="text-white/60 hover:text-white transition duration-200">Terms of Service</a>
                    <a href="#" className="text-white/60 hover:text-white transition duration-200">Support</a>
                    <a href="#" className="text-white/60 hover:text-white transition duration-200">FAQ</a>
                  </div>
                  <p className="text-white/50 text-sm">&copy; 2024 GigCampus. All rights reserved. Made with ❤️ for students worldwide.</p>
                </div>
              </div>
            </footer>
          </div>
        );
    }
  };

  return <div>{renderPage()}</div>;
}

export default App;