import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { 
  Mail, 
  Lock, 
  ArrowRight, 
  HeartPulse,
  Eye,
  EyeOff,
  ChevronLeft
} from 'lucide-react';

const HealthMateLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();    
  const [serverError, setServerError] = useState("");

  const port = import.meta.env.VITE_PORT || "http://localhost:8000" 

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
         const response = await fetch(
      `${port}/user/login`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
            email, password
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong");
    }
    console.log("Server Response:", data);
    alert("Login Successful ");
    navigate('/healthmatedashboard');
    } catch (error) {
    console.error("Login Error:", error.message);
    setServerError(error.message);

}
  };

  return (
    <div className="min-h-screen bg-[#F0F4F8] flex items-center justify-center p-4 font-sans">
      <div className="max-w-md w-full">
        
        {/* Back Button (Optional) */}
        <button
           onClick={() => navigate("/")}
           className="flex items-center gap-1 text-slate-500 hover:text-indigo-600 mb-6 transition-colors text-sm font-medium"
         >
           <ChevronLeft size={18} /> Back to home
         </button>

        <div className="bg-white rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.07)] p-8 md:p-12 relative overflow-hidden">
          
          {/* Top Branding */}
          <div className="flex flex-col items-center mb-10">
            <div className="bg-indigo-600 p-3 rounded-2xl shadow-lg shadow-indigo-200 mb-4">
              <HeartPulse className="text-white w-8 h-8" />
            </div>
            <h2 className="text-2xl font-black text-slate-800">Welcome Back</h2>
            <p className="text-slate-500 text-sm">Apne HealthMate account mein login karein.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">

            {serverError && (
  <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-2xl mb-4">
    {serverError}
  </div>
)}
            
            {/* Email Field */}
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-[2px] ml-1">
                Registered Email
              </label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={20} />
                <input 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ali@example.com"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 outline-none transition-all text-[15px]"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-[2px]">
                  Password
                </label>
                <button type="button" className="text-[11px] font-bold text-indigo-600 hover:underline uppercase tracking-wider">
                  Forgot?
                </button>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={20} />
                <input 
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 outline-none transition-all text-[15px]"
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Login Button */}
            <button 
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-2xl font-bold shadow-xl shadow-indigo-100 hover:shadow-indigo-200 transition-all flex items-center justify-center gap-2 group transform active:scale-[0.98]"
            >
              Sign In
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </button>

            {/* Bottom Link */}
            <div className="text-center pt-4">
                <p className="text-slate-500 text-sm">
                 Account nahi hai?{" "}
                 <span
                   onClick={() => navigate("/")}
                   className="text-indigo-600 font-bold cursor-pointer hover:underline"
                 >
                   Register Karein
                 </span>
               </p>

            </div>
          </form>

          {/* Subtle Security Badge */}
          <div className="mt-8 flex justify-center items-center gap-2 opacity-40">
            <div className="h-px w-8 bg-slate-300"></div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">End-to-End Encrypted</span>
            <div className="h-px w-8 bg-slate-300"></div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default HealthMateLogin;