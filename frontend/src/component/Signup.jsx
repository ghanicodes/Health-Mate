import React, { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { 
  User, 
  Mail, 
  Lock, 
  Phone, 
  ArrowRight, 
  ShieldCheck, 
  HeartPulse,
  Eye,
  EyeOff
} from 'lucide-react';

const HealthMateSignup = () => {
    const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");
  const [formData, setFormData] = useState({
    userName: '',
    email: '',
    phone: '',
    password: ''
  });

    const port = import.meta.env.VITE_PORT || "http://localhost:8000" 

  const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await fetch(
      `${port}/user/signup`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Signup Failed");
    }

    console.log("Server Response:", data);
    alert("Signup Successful");

    navigate("/login");

  } catch (error) {
    setServerError(error.message);
    console.error("Signup Error:", error.message);
  }
};

return (
    <div className="min-h-screen bg-[#F0F4F8] flex items-center justify-center p-4 font-sans">
      {/* Main Container */}
      <div className="max-w-5xl w-full bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Side: Brand Identity (Marketing) */}
        <div className="md:w-5/12 bg-gradient-to-br from-indigo-600 to-blue-700 p-12 text-white flex flex-col justify-between relative overflow-hidden">
          {/* Decorative Circles */}
          <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-64 h-64 bg-indigo-400/20 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-8">
              <div className="bg-white/20 p-2 rounded-xl backdrop-blur-md">
                <HeartPulse className="text-white w-8 h-8" />
              </div>
              <span className="text-2xl font-black tracking-tighter">HealthMate</span>
            </div>
            
            <h2 className="text-3xl font-bold leading-tight mb-4">
              Apni Sehat Ka <br /> <span className="text-indigo-200">Digital Safar</span> Shuru Karein.
            </h2>
            <p className="text-indigo-100/80 leading-relaxed text-sm">
              Upload reports, track vitals, and get AI-powered insights in Roman Urdu. 
              Mehfooz bhi, asaan bhi.
            </p>
          </div>

          <div className="relative z-10 space-y-4">
            <div className="flex items-center gap-3 text-sm bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/10">
              <ShieldCheck className="text-emerald-400 shrink-0" />
              <p>Aapka data encrypted aur mehfooz hai.</p>
            </div>
          </div>
        </div>

        {/* Right Side: Signup Form */}
        <div className="md:w-7/12 p-8 md:p-16 bg-white">
          <div className="max-w-md mx-auto">
            <div className="mb-10">
              <h3 className="text-2xl font-black text-slate-800">Account Banayein</h3>
              <p className="text-slate-500 text-sm mt-1">Join thousands of smart families today.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

                {serverError && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-2xl mb-4">
                  {serverError}
                </div>
              )}
              
              {/* User Name Field */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
                  <input 
                    type="text"
                    name="userName"
                    placeholder="E.g. Ali Khan"
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 outline-none transition-all text-sm"
                    required
                    value={formData.userName}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Email Field */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
                  <input 
                    type="email"
                    placeholder="name@example.com"
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 outline-none transition-all text-sm"
                    required
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Phone Field */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Phone Number</label>
                <div className="relative group">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
                  <input 
                    type="tel"
                    placeholder="03xx xxxxxxx"
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 outline-none transition-all text-sm"
                    required
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
                  <input 
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-12 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 outline-none transition-all text-sm"
                    required
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button 
                type="submit"
                className="w-full bg-slate-900 hover:bg-indigo-600 text-white py-4 rounded-2xl font-bold shadow-xl shadow-slate-200 hover:shadow-indigo-200 transition-all flex items-center justify-center gap-2 group mt-4"
              >
                Create Account 
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </button>

            <p className="text-center text-slate-500 text-xs mt-6">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-indigo-600 font-bold hover:underline cursor-pointer"
              >
                Sign In
              </Link>
            </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthMateSignup;









// import React, { useState } from 'react';
// import { 
//   User, 
//   Mail, 
//   Lock, 
//   Phone, 
//   ArrowRight, 
//   ShieldCheck, 
//   HeartPulse,
//   Eye,
//   EyeOff,
//   AlertCircle
// } from 'lucide-react';

// const HealthMateSignup = () => {
//   const [showPassword, setShowPassword] = useState(false);
  
//   // 1. Form Data State
//   const [formData, setFormData] = useState({
//     userName: '',
//     email: '',
//     phone: '',
//     password: ''
//   });

//   // 2. Error State for individual fields
//   const [errors, setErrors] = useState({
//     userName: '',
//     email: '',
//     phone: '',
//     password: ''
//   });

//   // 3. Handle Input Change (typing start hote hi error clear hoga)
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
    
//     // Clear error for this specific field
//     if (errors[name]) {
//       setErrors(prev => ({ ...prev, [name]: '' }));
//     }
//   };

//   // 4. Handle Submit with MongoDB Error Parsing
//  const handleSubmit = async (e) => {
//   e.preventDefault();

//   try {
//     const response = await fetch(`${import.meta.env.VITE_PORT}/user/signup`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(formData),
//     });

//     const data = await response.json();

//     if (!response.ok) {
//       throw new Error(data.message);
//     }

//     console.log("Success:", data);
//     alert("Account Created Successfully");

//   } catch (error) {

//     const newErrors = { userName: '', email: '', phone: '', password: '' };

//     const errorMessage = error.message;

//     if (errorMessage.includes('email')) {
//       newErrors.email = "User already exists with this email";
//     } 
//     else if (errorMessage.includes('phone')) {
//       newErrors.phone = "Phone number already registered";
//     } 
//     else if (errorMessage.includes('userName')) {
//       newErrors.userName = "Username already taken";
//     }

//     setErrors(newErrors);

//     console.log("Backend Error:", errorMessage);
//   }
// };

//   return (
//     <div className="min-h-screen bg-[#F0F4F8] flex items-center justify-center p-4 font-sans">
//       <div className="max-w-5xl w-full bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] overflow-hidden flex flex-col md:flex-row">
        
//         {/* Left Side: Brand Identity */}
//         <div className="md:w-5/12 bg-gradient-to-br from-indigo-600 to-blue-700 p-12 text-white flex flex-col justify-between relative overflow-hidden">
//           <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
//           <div className="relative z-10">
//             <div className="flex items-center gap-2 mb-8">
//               <div className="bg-white/20 p-2 rounded-xl backdrop-blur-md">
//                 <HeartPulse className="text-white w-8 h-8" />
//               </div>
//               <span className="text-2xl font-black tracking-tighter">HealthMate</span>
//             </div>
//             <h2 className="text-3xl font-bold leading-tight mb-4">
//               Apni Sehat Ka <br /> <span className="text-indigo-200">Digital Safar</span> Shuru Karein.
//             </h2>
//             <p className="text-indigo-100/80 leading-relaxed text-sm">
//               Upload reports, track vitals, and get AI-powered insights in Roman Urdu.
//             </p>
//           </div>
//           <div className="relative z-10 space-y-4">
//             <div className="flex items-center gap-3 text-sm bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/10">
//               <ShieldCheck className="text-emerald-400 shrink-0" />
//               <p>Aapka data encrypted aur mehfooz hai.</p>
//             </div>
//           </div>
//         </div>

//         {/* Right Side: Signup Form */}
//         <div className="md:w-7/12 p-8 md:p-16 bg-white">
//           <div className="max-w-md mx-auto">
//             <div className="mb-10">
//               <h3 className="text-2xl font-black text-slate-800">Account Banayein</h3>
//               <p className="text-slate-500 text-sm mt-1">Join thousands of smart families today.</p>
//             </div>

//             <form onSubmit={handleSubmit} className="space-y-5">
              
//               {/* User Name Field */}
//               <div className="space-y-1">
//                 <div className="flex justify-between items-center px-1">
//                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Full Name</label>
//                     {errors.userName && <span className="text-[10px] font-bold text-rose-500 flex items-center gap-1"><AlertCircle size={10}/> {errors.userName}</span>}
//                 </div>
//                 <div className="relative group">
//                   <User className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${errors.userName ? 'text-rose-500' : 'text-slate-400 group-focus-within:text-indigo-600'}`} size={18} />
//                   <input 
//                     type="text"
//                     name="userName"
//                     value={formData.userName}
//                     onChange={handleChange}
//                     placeholder="E.g. Ali Khan"
//                     className={`w-full pl-12 pr-4 py-4 bg-slate-50 border rounded-2xl focus:bg-white focus:ring-4 outline-none transition-all text-sm ${errors.userName ? 'border-rose-300 ring-rose-50' : 'border-slate-100 focus:ring-indigo-50 focus:border-indigo-500'}`}
//                     required
//                   />
//                 </div>
//               </div>

//               {/* Email Field */}
//               <div className="space-y-1">
//                 <div className="flex justify-between items-center px-1">
//                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email Address</label>
//                     {errors.email && <span className="text-[10px] font-bold text-rose-500 flex items-center gap-1"><AlertCircle size={10}/> {errors.email}</span>}
//                 </div>
//                 <div className="relative group">
//                   <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${errors.email ? 'text-rose-500' : 'text-slate-400 group-focus-within:text-indigo-600'}`} size={18} />
//                   <input 
//                     type="email"
//                     name="email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     placeholder="name@example.com"
//                     className={`w-full pl-12 pr-4 py-4 bg-slate-50 border rounded-2xl focus:bg-white focus:ring-4 outline-none transition-all text-sm ${errors.email ? 'border-rose-300 ring-rose-50' : 'border-slate-100 focus:ring-indigo-50 focus:border-indigo-500'}`}
//                     required
//                   />
//                 </div>
//               </div>

//               {/* Phone Field */}
//               <div className="space-y-1">
//                 <div className="flex justify-between items-center px-1">
//                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Phone Number</label>
//                     {errors.phone && <span className="text-[10px] font-bold text-rose-500 flex items-center gap-1"><AlertCircle size={10}/> {errors.phone}</span>}
//                 </div>
//                 <div className="relative group">
//                   <Phone className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${errors.phone ? 'text-rose-500' : 'text-slate-400 group-focus-within:text-indigo-600'}`} size={18} />
//                   <input 
//                     type="tel"
//                     name="phone"
//                     value={formData.phone}
//                     onChange={handleChange}
//                     placeholder="03xx xxxxxxx"
//                     className={`w-full pl-12 pr-4 py-4 bg-slate-50 border rounded-2xl focus:bg-white focus:ring-4 outline-none transition-all text-sm ${errors.phone ? 'border-rose-300 ring-rose-50' : 'border-slate-100 focus:ring-indigo-50 focus:border-indigo-500'}`}
//                     required
//                   />
//                 </div>
//               </div>

//               {/* Password Field */}
//               <div className="space-y-1">
//                 <div className="flex justify-between items-center px-1">
//                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Password</label>
//                     {errors.password && <span className="text-[10px] font-bold text-rose-500 flex items-center gap-1"><AlertCircle size={10}/> {errors.password}</span>}
//                 </div>
//                 <div className="relative group">
//                   <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${errors.password ? 'text-rose-500' : 'text-slate-400 group-focus-within:text-indigo-600'}`} size={18} />
//                   <input 
//                     type={showPassword ? "text" : "password"}
//                     name="password"
//                     value={formData.password}
//                     onChange={handleChange}
//                     placeholder="••••••••"
//                     className={`w-full pl-12 pr-12 py-4 bg-slate-50 border rounded-2xl focus:bg-white focus:ring-4 outline-none transition-all text-sm ${errors.password ? 'border-rose-300 ring-rose-50' : 'border-slate-100 focus:ring-indigo-50 focus:border-indigo-500'}`}
//                     required
//                   />
//                   <button 
//                     type="button"
//                     onClick={() => setShowPassword(!showPassword)}
//                     className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
//                   >
//                     {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//                   </button>
//                 </div>
//               </div>

//               <button 
//                 type="submit"
//                 className="w-full bg-slate-900 hover:bg-indigo-600 text-white py-4 rounded-2xl font-bold shadow-xl transition-all flex items-center justify-center gap-2 group mt-4"
//               >
//                 Create Account 
//                 <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
//               </button>

//               <p className="text-center text-slate-500 text-xs mt-6">
//                 Already have an account? <span className="text-indigo-600 font-bold cursor-pointer hover:underline">Sign In</span>
//               </p>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HealthMateSignup;