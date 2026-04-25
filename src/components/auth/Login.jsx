import React, { useState } from "react";
import {
  ShoppingCart,
  Eye,
  EyeOff,
  X,
  Lock,
  Mail,
  ShoppingBag,
} from "lucide-react";
import logo from "../../image/logo.png";
import ecomlogo from "../../image/ecom-logo.png";
function Login({ onClose, onSwitchToRegister }) {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) return "Email is required";
    if (!emailRegex.test(email)) return "Please enter a valid email address";
    return "";
  };

  const validatePassword = (password) => {
    if (!password) return "Password is required";
    if (password.length < 6) return "Password must be at least 6 characters";
    return "";
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateField(field, formData[field]);
  };

  const validateField = (field, value) => {
    let error = "";
    if (field === "email") error = validateEmail(value);
    if (field === "password") error = validatePassword(value);
    setErrors((prev) => ({ ...prev, [field]: error }));
    return error;
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) validateField(field, value);
  };

  const handleSubmit = () => {
    const emailError = validateEmail(formData.email);
    const passwordError = validatePassword(formData.password);
    setErrors({ email: emailError, password: passwordError });
    setTouched({ email: true, password: true });
    if (!emailError && !passwordError) {
      console.log("Login Data:", formData);
      alert("Login successful!\n\nEmail: " + formData.email);
      if (typeof onClose === "function") onClose();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSubmit();
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget && typeof onClose === "function")
      onClose();
  };

  return (
    <>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(30px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fade {
          animation: fadeIn 0.3s ease-out;
        }
        .animate-slide-up {
          animation: slideUp 0.5s ease-out;
        }
        .animate-slide-left {
          animation: slideInLeft 0.5s ease-out;
        }
        .animate-slide-right {
          animation: slideInRight 0.5s ease-out;
        }
        .animate-scale {
          animation: scaleIn 0.4s ease-out;
        }
        .delay-100 {
          animation-delay: 0.1s;
          opacity: 0;
          animation-fill-mode: forwards;
        }
        .delay-200 {
          animation-delay: 0.2s;
          opacity: 0;
          animation-fill-mode: forwards;
        }
        .delay-300 {
          animation-delay: 0.3s;
          opacity: 0;
          animation-fill-mode: forwards;
        }
        .delay-400 {
          animation-delay: 0.4s;
          opacity: 0;
          animation-fill-mode: forwards;
        }
      `}</style>
      <div
        className="fixed inset-0 bg-gradient-to-br from-blue-900/40 to-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade"
        onClick={handleBackdropClick}
      >
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-4xl w-full flex flex-col md:flex-row relative animate-scale">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 hover:bg-gray-100 rounded-full transition-all duration-200 hover:rotate-90"
          >
            <X size={20} className="text-gray-600" />
          </button>

          <div className="md:w-1/2 relative overflow-hidden   from-blue-600 to-blue-800 animate-slide-left">
            <img
              src={logo}
              alt="Shopping"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-blue-800/50 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <div className="inline-flex items-center bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full mb-3">
                <ShoppingBag size={16} className="mr-2" />

                <span className="text-xs font-semibold">
                  My Daily Bill Ecom
                </span>
              </div>
              <h1 className="text-3xl font-bold mb-2 leading-tight">
                Welcome!
              </h1>
              <p className="text-blue-100 text-sm">
                Login to access your account, track orders, and enjoy exclusive
                deals.
              </p>
            </div>
          </div>

          <div className="p-6 md:p-8 md:w-1/2 overflow-y-auto max-h-[90vh] bg-gradient-to-b from-white to-blue-50/30 animate-slide-right">
            <div className="max-w-md mx-auto"> 
              <div className="text-center mb-6 animate-slide-up delay-200">
                <h1 className="text-center text-gray-500 text-xl font-semibold ">
                  Login
                </h1>
                <p className="text-gray-500 text-sm">
                  Enter your credentials to continue
                </p>
              </div>

              <div className="space-y-4">
                <div className="animate-slide-up delay-300">
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      onBlur={() => handleBlur("email")}
                      onKeyPress={handleKeyPress}
                      className={`w-full pl-10 pr-3 py-2.5 rounded-lg border-2 ${
                        touched.email && errors.email
                          ? "border-red-400 bg-red-50"
                          : "border-gray-200 bg-white"
                      } focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all text-sm`}
                      placeholder="you@example.com"
                    />
                  </div>
                  {touched.email && errors.email && (
                    <p className="text-red-500 text-xs mt-1.5 ml-1 flex items-center">
                      <span className="mr-1">⚠</span> {errors.email}
                    </p>
                  )}
                </div>

                <div className="animate-slide-up delay-400">
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <Lock
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={(e) => handleChange("password", e.target.value)}
                      onBlur={() => handleBlur("password")}
                      onKeyPress={handleKeyPress}
                      className={`w-full pl-10 pr-10 py-2.5 rounded-lg border-2 ${
                        touched.password && errors.password
                          ? "border-red-400 bg-red-50"
                          : "border-gray-200 bg-white"
                      } focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all text-sm`}
                      placeholder="Enter your password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600 transition-colors"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  {touched.password && errors.password && (
                    <p className="text-red-500 text-xs mt-1.5 ml-1 flex items-center">
                      <span className="mr-1">⚠</span> {errors.password}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between animate-slide-up delay-400">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="w-3.5 h-3.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-xs text-gray-600">
                      Remember me
                    </span>
                  </label>
                  <button
                    type="button"
                    className="text-xs text-blue-600 font-semibold hover:text-blue-700 hover:underline transition-colors"
                  >
                    Forgot Password?
                  </button>
                </div>

                <button
                  onClick={handleSubmit}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transform hover:-translate-y-0.5 animate-slide-up delay-400 text-sm"
                >
                  Login to Account
                </button>

                <div className="relative my-4 animate-slide-up delay-400">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="px-3 bg-white text-gray-500">or</span>
                  </div>
                </div>

                <p className="text-center text-xs text-gray-600 animate-slide-up delay-400">
                  Don't have an account?{" "}
                  <button
                    type="button"
                    onClick={onSwitchToRegister}
                    className="text-blue-600 font-bold hover:text-blue-700 hover:underline transition-colors"
                  >
                    Create Account
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Login;
