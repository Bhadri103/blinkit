import React, { useState } from "react";
import {
  ShoppingCart,
  Eye,
  EyeOff,
  X,
  Lock,
  Mail,
  Phone,
  MapPin,
  User,
  Hash,
  ShoppingBag,
} from "lucide-react";
import logo from "../../image/logo.png";
import ecomlogo from "../../image/ecom-logo.png";

function Register({ onClose, onSwitchToLogin }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    address: "",
    pincode: "",
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Validation helpers (kept simple)
  const validateName = (name) => {
    if (!name) return "Name is required";
    if (name.length < 2) return "Name must be at least 2 characters";
    return "";
  };
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) return "Email is required";
    if (!emailRegex.test(email)) return "Please enter a valid email address";
    return "";
  };
  const validateMobile = (mobile) => {
    if (!mobile) return "Mobile number is required";
    if (!/^\d{10}$/.test(mobile)) return "Mobile number must be 10 digits";
    return "";
  };
  const validatePassword = (password) => {
    if (!password) return "Password is required";
    if (password.length < 8) return "Password must be at least 8 characters";
    return "";
  };
  const validateConfirmPassword = (confirm) => {
    if (!confirm) return "Please confirm your password";
    if (confirm !== formData.password) return "Passwords do not match";
    return "";
  };
  const validateAddress = (address) => {
    if (!address) return "Address is required";
    if (address.length < 10) return "Please provide a more complete address";
    return "";
  };
  const validatePincode = (pincode) => {
    if (!pincode) return "Pincode is required";
    if (!/^\d{6}$/.test(pincode)) return "Pincode must be 6 digits";
    return "";
  };

  const handleBlur = (field) => {
    setTouched((p) => ({ ...p, [field]: true }));
    validateField(field, formData[field]);
  };

  const validateField = (field, value) => {
    let error = "";
    switch (field) {
      case "name":
        error = validateName(value);
        break;
      case "email":
        error = validateEmail(value);
        break;
      case "mobile":
        error = validateMobile(value);
        break;
      case "password":
        error = validatePassword(value);
        break;
      case "confirmPassword":
        error = validateConfirmPassword(value);
        break;
      case "address":
        error = validateAddress(value);
        break;
      case "pincode":
        error = validatePincode(value);
        break;
      default:
        break;
    }
    setErrors((p) => ({ ...p, [field]: error }));
    return error;
  };

  const handleChange = (field, value) => {
    setFormData((p) => ({ ...p, [field]: value }));
    if (touched[field]) validateField(field, value);
    if (field === "password" && touched.confirmPassword) {
      const confirmError =
        formData.confirmPassword !== value ? "Passwords do not match" : "";
      setErrors((p) => ({ ...p, confirmPassword: confirmError }));
    }
  };

  const handleSubmit = () => {
    const newErrors = {
      name: validateName(formData.name),
      email: validateEmail(formData.email),
      mobile: validateMobile(formData.mobile),
      password: validatePassword(formData.password),
      confirmPassword: validateConfirmPassword(formData.confirmPassword),
      address: validateAddress(formData.address),
      pincode: validatePincode(formData.pincode),
    };
    setErrors(newErrors);
    setTouched({
      name: true,
      email: true,
      mobile: true,
      password: true,
      confirmPassword: true,
      address: true,
      pincode: true,
    });

    const hasErrors = Object.values(newErrors).some(Boolean);
    if (!hasErrors) {
      console.log("Register Data:", formData);
      alert(`Registration successful!\n\nWelcome, ${formData.name}!`);
      if (typeof onClose === "function") onClose();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget && typeof onClose === "function")
      onClose();
  };

  return (
    <>
      {/* animation keyframes & helper classes copied from Login so Register animates the same */}
      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(30px);} to { opacity:1; transform: translateY(0);} }
        @keyframes slideInLeft { from { opacity:0; transform: translateX(-30px);} to { opacity:1; transform: translateX(0);} }
        @keyframes slideInRight { from { opacity:0; transform: translateX(30px);} to { opacity:1; transform: translateX(0);} }
        @keyframes scaleIn { from { opacity:0; transform: scale(.9);} to { opacity:1; transform: scale(1);} }

        .animate-fade { animation: fadeIn 0.3s ease-out; }
        .animate-slide-up { animation: slideUp 0.45s ease-out; }
        .animate-slide-left { animation: slideInLeft 0.45s ease-out; }
        .animate-slide-right { animation: slideInRight 0.45s ease-out; }
        .animate-scale { animation: scaleIn 0.38s ease-out; }

        .delay-100 { animation-delay: 0.1s; opacity: 0; animation-fill-mode: forwards; }
        .delay-200 { animation-delay: 0.2s; opacity: 0; animation-fill-mode: forwards; }
        .delay-300 { animation-delay: 0.3s; opacity: 0; animation-fill-mode: forwards; }
        .delay-400 { animation-delay: 0.4s; opacity: 0; animation-fill-mode: forwards; }
      `}</style>

      <div
        className="fixed inset-0 bg-gradient-to-br from-blue-900/30 to-slate-900/30 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade"
        onClick={handleBackdropClick}
      >
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden w-full max-w-6xl flex flex-col md:flex-row relative animate-scale">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 hover:bg-gray-100 rounded-full transition-all duration-200 hover:rotate-90"
            aria-label="Close"
          >
            <X size={20} className="text-gray-600" />
          </button>

          {/* Left illustration — animate same as Login */}
          <div className="md:w-1/2 relative overflow-hidden animate-slide-left delay-100">
            <img src={logo} alt="Illustration" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-blue-800/50 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <div className="inline-flex items-center bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full mb-3">
                <ShoppingBag size={16} className="mr-2" />
                <span className="text-xs font-semibold">My Daily Bill Ecom</span>
              </div>
              <h1 className="text-3xl font-bold mb-2 leading-tight">Welcome!</h1>
              <p className="text-blue-100 text-sm">
                Create an account to manage orders, track sales, and access seller tools.
              </p>
            </div>
          </div>

          {/* Right form — animate same as Login */}
          <div className="p-6 md:p-10 md:w-1/2 overflow-y-auto max-h-[86vh] bg-gradient-to-b from-white to-blue-50/20 animate-slide-right delay-100">
            <div className="max-w-xl mx-auto">
              <div className="text-center mb-6 animate-slide-up delay-200">
                <h2 className="text-gray-600 text-lg font-semibold">Create Account</h2>
                <p className="text-gray-500 text-sm">Please fill in your details to create an account</p>
              </div>

              <form onKeyDown={handleKeyPress}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="animate-slide-up delay-250">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                    <div className="relative">
                      <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        onBlur={() => handleBlur("name")}
                        placeholder="Enter your name"
                        className={`w-full pl-10 pr-3 py-2.5 rounded-lg border-2 ${touched.name && errors.name ? "border-red-400 bg-red-50" : "border-gray-200 bg-white"} focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm`}
                      />
                    </div>
                    {touched.name && errors.name && <p className="text-red-500 text-xs mt-1.5 ml-1">⚠ {errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div className="animate-slide-up delay-275">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        onBlur={() => handleBlur("email")}
                        placeholder="Enter your email"
                        className={`w-full pl-10 pr-3 py-2.5 rounded-lg border-2 ${touched.email && errors.email ? "border-red-400 bg-red-50" : "border-gray-200 bg-white"} focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm`}
                      />
                    </div>
                    {touched.email && errors.email && <p className="text-red-500 text-xs mt-1.5 ml-1">⚠ {errors.email}</p>}
                  </div>

                  {/* Mobile */}
                  <div className="animate-slide-up delay-300">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Mobile Number</label>
                    <div className="relative">
                      <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="tel"
                        value={formData.mobile}
                        onChange={(e) => handleChange("mobile", e.target.value.replace(/\D/g, "").slice(0, 10))}
                        onBlur={() => handleBlur("mobile")}
                        placeholder="Enter your mobile number"
                        className={`w-full pl-10 pr-3 py-2.5 rounded-lg border-2 ${touched.mobile && errors.mobile ? "border-red-400 bg-red-50" : "border-gray-200 bg-white"} focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm`}
                      />
                    </div>
                    {touched.mobile && errors.mobile && <p className="text-red-500 text-xs mt-1.5 ml-1">⚠ {errors.mobile}</p>}
                  </div>

                  {/* Pincode */}
                  <div className="animate-slide-up delay-325">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Pincode</label>
                    <div className="relative">
                      <Hash size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        value={formData.pincode}
                        onChange={(e) => handleChange("pincode", e.target.value.replace(/\D/g, "").slice(0, 6))}
                        onBlur={() => handleBlur("pincode")}
                        placeholder="Enter your pincode"
                        className={`w-full pl-10 pr-3 py-2.5 rounded-lg border-2 ${touched.pincode && errors.pincode ? "border-red-400 bg-red-50" : "border-gray-200 bg-white"} focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm`}
                      />
                    </div>
                    {touched.pincode && errors.pincode && <p className="text-red-500 text-xs mt-1.5 ml-1">⚠ {errors.pincode}</p>}
                  </div>

                  {/* Password */}
                  <div className="animate-slide-up delay-350">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
                    <div className="relative">
                      <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type={showPassword ? "text" : "password"}
                        value={formData.password}
                        onChange={(e) => handleChange("password", e.target.value)}
                        onBlur={() => handleBlur("password")}
                        placeholder="Enter your password"
                        className={`w-full pl-10 pr-10 py-2.5 rounded-lg border-2 ${touched.password && errors.password ? "border-red-400 bg-red-50" : "border-gray-200 bg-white"} focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm`}
                      />
                      <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600">
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                    {touched.password && errors.password && <p className="text-red-500 text-xs mt-1.5 ml-1">⚠ {errors.password}</p>}
                  </div>

                  {/* Confirm Password */}
                  <div className="animate-slide-up delay-375">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Confirm Password</label>
                    <div className="relative">
                      <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        value={formData.confirmPassword}
                        onChange={(e) => handleChange("confirmPassword", e.target.value)}
                        onBlur={() => handleBlur("confirmPassword")}
                        placeholder="Re-enter your password"
                        className={`w-full pl-10 pr-10 py-2.5 rounded-lg border-2 ${touched.confirmPassword && errors.confirmPassword ? "border-red-400 bg-red-50" : "border-gray-200 bg-white"} focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm`}
                      />
                      <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600">
                        {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                    {touched.confirmPassword && errors.confirmPassword && <p className="text-red-500 text-xs mt-1.5 ml-1">⚠ {errors.confirmPassword}</p>}
                  </div>

                  {/* Address full width */}
                  <div className="md:col-span-2 animate-slide-up delay-400">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Address</label>
                    <div className="relative">
                      <MapPin size={16} className="absolute left-3 top-3 text-gray-400" />
                      <textarea
                        rows={3}
                        value={formData.address}
                        onChange={(e) => handleChange("address", e.target.value)}
                        onBlur={() => handleBlur("address")}
                        placeholder="Enter your full address"
                        className={`w-full pl-10 pr-3 py-2.5 rounded-lg border-2 ${touched.address && errors.address ? "border-red-400 bg-red-50" : "border-gray-200 bg-white"} focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm`}
                      />
                    </div>
                    {touched.address && errors.address && <p className="text-red-500 text-xs mt-1.5 ml-1">⚠ {errors.address}</p>}
                  </div>

                  {/* Submit */}
                  <div className="md:col-span-2 pt-1 animate-slide-up delay-420">
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg shadow-blue-500/20 hover:shadow-xl"
                    >
                      Register
                    </button>

                    <p className="text-center text-sm text-gray-600 mt-4">
                      Already have an account?{" "}
                      <button type="button" onClick={onSwitchToLogin} className="text-blue-600 font-semibold hover:text-blue-700 hover:underline">
                        Login
                      </button>
                    </p>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Register;
