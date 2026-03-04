// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import UploadReport from './UploadReport'; 
// import VitalsForm from "./VitalsForm";
// import VitalsReport from "./VitalsReport";
// import MedicalReport from "./MedicalReport";

// import {
//   LayoutDashboard,
//   FileUp,
//   History,
//   Heart,
//   Settings,
//   Bell,
//   Search,
//   ArrowUpRight,
//   ShieldCheck,
//   Stethoscope,
//   Menu,
// } from "lucide-react";

// const HealthMatePro = () => {
//   const [activePage, setActivePage] = useState("dashboard"); 
//   const [loading, setLoading] = useState(true);
//   const [isSidebarOpen, setSidebarOpen] = useState(false); 
//   const navigate = useNavigate();
//   const [vitals, setVitals] = useState([]);
//   const [medicalReports, setMedicalReports] = useState([]);
//   const [userName, setUserName] = useState("User"); 

//   const port = import.meta.env.VITE_PORT || "http://localhost:8000" 

// useEffect(() => {
//   const checkAuth = async () => {
//     try {
//       const res = await fetch(`${port}/user/dashboard`, {
//         method: "GET",
//         credentials: "include",
//       });
      
//       const data = await res.json(); 
      
//       if (res.status === 401) {
//         navigate("/login");
//       } else {
//         setUserName(data.user.userName || "User"); 
//         setLoading(false);
//       }
//     } catch (error) {
//       navigate("/login");
//     }
//   };
//   checkAuth();
// }, [navigate]);


//   // Fetch Vitals 
//   useEffect(() => {
//   if (activePage === "vitalsreport") {
//     fetch(`${port}/user/getvitals`, {
//       credentials: "include",
//     })
//       .then(res => res.json())
//       .then(data => {
//         setVitals(data.data || []);
//       })
//       .catch(err => console.error(err));
//   }
// }, [activePage]);


// // Fetch Medical Reports
// useEffect(() => {
//   if (activePage === "medicalreport") {
//     fetch(`${port}/user/get-file`, {
//       credentials: "include",
//     })
//       .then(res => res.json())
//       .then(data => {
//        console.log("Medical API Response:", data);

//        setMedicalReports(data.files || []);
//        })
//       .catch(err => console.error("Medical Report Fetch Error:", err));
//   }
// }, [activePage]);

//   // --- Loading Screen ---
//   if (loading) return (
//     <div className="h-screen flex items-center justify-center bg-[#F8FAFC]">
//       <div className="flex flex-col items-center gap-4">
//         <Heart className="text-indigo-600 animate-pulse w-12 h-12" />
//         <p className="font-bold text-slate-400 text-sm uppercase tracking-widest">Loading Dashboard...</p>
//       </div>
//     </div>
//   );

//   return (
//     <div className="flex min-h-screen bg-[#F8FAFC] font-sans antialiased text-slate-900">
      
//       {/* Mobile Sidebar Overlay */}
//       {isSidebarOpen && (
//         <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
//       )}

//       {/* --- Sidebar Navigation --- */}
//       <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 p-6 transform transition-transform lg:relative lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
//         <div className="flex items-center gap-3 mb-10 px-2">
//           <div className="h-10 w-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
//             <Heart className="text-white w-6 h-6" />
//           </div>
//           <span className="text-xl font-black tracking-tight text-slate-800">HealthMate</span>
//         </div>

//         <nav className="flex-1 space-y-2">
//           <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" active={activePage === "dashboard"} onClick={() => {setActivePage("dashboard"); setSidebarOpen(false);}} />
//           <NavItem icon={<FileUp size={20} />} label="Upload Report" active={activePage === "upload"} onClick={() => {setActivePage("upload"); setSidebarOpen(false);}} />
//           <NavItem icon={<FileUp size={20} />} label="Check Vitals" active={activePage === "vitalsform"} onClick={() => {setActivePage("vitalsform"); setSidebarOpen(false);}} />
//           <NavItem icon={<FileUp size={20} />} label="Vitals Report" active={activePage === "vitalsreport"} onClick={() => {setActivePage("vitalsreport"); setSidebarOpen(false);}} />
//           <NavItem
//   icon={<History size={20} />}
//   label="Check Medical Report"
//   active={activePage === "medicalreport"}
//   onClick={() => {
//     setActivePage("medicalreport");
//     setSidebarOpen(false);
//   }}
// />
//           <NavItem icon={<Stethoscope size={20} />} label="Consultation" active={activePage === "doctor"} onClick={() => {setActivePage("doctor"); setSidebarOpen(false);}} />
//         </nav>

//         <div className="mt-auto bg-slate-50 p-4 rounded-2xl border border-slate-100">
//           <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">Pro Tip:</p>
//           <p className="text-xs text-slate-600 leading-relaxed">Always upload clear photos of your reports for better AI results.</p>
//         </div>
//       </aside>

//       {/* --- Main Content Area --- */}
//       <main className="flex-1 overflow-y-auto overflow-x-hidden">
        
//         {/* Header */}
//         <header className="bg-white/80 backdrop-blur-md sticky top-0 z-20 border-b border-slate-200 px-4 md:px-8 py-4 flex justify-between items-center">
//           <button className="p-2 lg:hidden text-slate-600 hover:bg-slate-100 rounded-lg" onClick={() => setSidebarOpen(true)}>
//             <Menu size={24} />
//           </button>
          
//           <div className="relative w-full max-w-md hidden sm:block mx-4">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
//             <input type="text" placeholder="Search records..." className="w-full pl-10 pr-4 py-2 bg-slate-100 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500" />
//           </div>

//           <div className="flex items-center gap-4">
//             <button className="p-2 text-slate-500 bg-slate-50 rounded-full relative">
//               <Bell size={20} />
//               <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
//             </button>
//             <div className="h-10 w-10 rounded-full border-2 border-indigo-100 overflow-hidden cursor-pointer hover:scale-105 transition-transform">
//               <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
//             </div>
//           </div>
//         </header>

//        {/* Dynamic Pages */}

// <div className="p-4 md:p-8 max-w-6xl mx-auto">
//   {activePage === "dashboard" ? (
//     // <DashboardView setActivePage={setActivePage} />
//     <DashboardView setActivePage={setActivePage} userName={userName} /> 
//   ) : activePage === "upload" ? (
//     <UploadReport onBack={() => setActivePage("dashboard")} />
//   ) : activePage === "vitalsreport" ? (
//     <VitalsReport
//       reports={vitals}
//       onBack={() => setActivePage("dashboard")}
//     />
//   ) : activePage === "vitalsform" ? (
//     <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
//       <VitalsForm onBack={() => setActivePage("dashboard")} />
//     </div>
//   ) : activePage === "medicalreport" ? (
//     <div>
//         {medicalReports?.length > 0 ? (
//         medicalReports.map((item) => (
//           <MedicalReport
//             key={item._id}
//             report={item}
//             onBack={() => setActivePage("dashboard")}
//           />
//         ))
//       ) : (
//         <div className="h-64 flex items-center justify-center text-slate-400 border border-dashed border-slate-200 rounded-2xl">
//           No Medical Reports Found
//         </div>
//       )}
//     </div>
//   ) : (
//     <div className="h-64 flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-200 rounded-[2rem]">
//       <Settings className="w-12 h-12 mb-2 opacity-20" />
//       <p className="font-medium">
//         {activePage.charAt(0).toUpperCase() + activePage.slice(1)} Page Coming Soon
//       </p>
//     </div>
//   )}
// </div>
//       </main>
//     </div>
//   );
// };

// // --- Sub-Component: Dashboard Content ---
// const DashboardView = ({ setActivePage, userName }) => (
//   <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-700">
//     <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
//       <div>
//         <h1 className="text-3xl font-black text-slate-900 tracking-tight">Health Dashboard</h1>
//         <p className="text-slate-500 font-medium">Welcome back, {userName}</p>
//       </div>
//       <button 
//         onClick={() => setActivePage("upload")} 
//         className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3.5 rounded-2xl font-bold shadow-xl shadow-indigo-100 flex items-center gap-2 transition-all hover:scale-105 active:scale-95"
//       >
//         <FileUp size={20} /> Upload New Report
//       </button>
//     </div>

//     {/* Vitals Grid */}
//     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//       <VitalCard label="Heart Rate" value="72" unit="bpm" trend="Normal" color="rose" />
//       <VitalCard label="Glucose Level" value="98" unit="mg/dL" trend="Stable" color="emerald" />
//       <VitalCard label="Blood Pressure" value="118/79" unit="mmHg" trend="Optimal" color="blue" />
//     </div>

//     <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//       {/* AI Analysis Card */}
//       <div className="lg:col-span-2 space-y-6">
//         <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-8 relative">
//           <div className="flex justify-between items-center mb-8">
//             <h3 className="font-bold text-xl text-slate-800">Latest AI Analysis</h3>
//             <button className="text-indigo-600 text-sm font-black flex items-center gap-1 hover:bg-indigo-50 px-3 py-1 rounded-lg transition-colors">FULL REPORT <ArrowUpRight size={16}/></button>
//           </div>
//           <div className="bg-indigo-50/40 rounded-3xl p-6 border border-indigo-100/50">
//             <div className="flex items-center gap-2 mb-4">
//               <ShieldCheck className="text-indigo-600" size={22} />
//               <span className="text-[10px] font-black text-indigo-700 uppercase tracking-[2px]">Gemini Intelligence</span>
//             </div>
//             <p className="text-slate-700 text-lg leading-relaxed mb-6 font-medium italic">
//               "Aapki reports normal hain. HDL level ko behtar karne ke liye rozana nuts ka istemal karein."
//             </p>
//             <div className="flex flex-wrap gap-2">
//               <span className="bg-white px-4 py-2 rounded-xl text-xs font-bold text-slate-600 border border-slate-200/50 shadow-sm">Eat Walnuts</span>
//               <span className="bg-white px-4 py-2 rounded-xl text-xs font-bold text-slate-600 border border-slate-200/50 shadow-sm">Low Salt</span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Activity Timeline */}
//       <div className="space-y-6">
//         <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden h-full">
//           <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full -mr-16 -mt-16"></div>
//           <h3 className="text-lg font-bold mb-6 flex items-center gap-2"><History size={18} className="text-indigo-400"/> Recent Activity</h3>
//           <div className="space-y-8 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[1px] before:bg-slate-800">
//             <TimelineItem date="Today" title="Sugar Level Added" color="bg-emerald-400" />
//             <TimelineItem date="2 Mar" title="CBC Analysis" color="bg-indigo-400" />
//             <TimelineItem date="28 Feb" title="Dr. Consultation" color="bg-amber-400" />
//           </div>
//         </div>
//       </div>
//     </div>
//   </div>
// );

// // --- Small Reusable Components ---
// const NavItem = ({ icon, label, active, onClick }) => (
//   <div onClick={onClick} className={`flex items-center gap-3 px-5 py-4 rounded-2xl cursor-pointer transition-all ${active ? "bg-indigo-600 text-white shadow-xl shadow-indigo-100 scale-[1.02]" : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"}`}>
//     {icon} <span className="font-bold text-[15px]">{label}</span>
//   </div>
// );

// const VitalCard = ({ label, value, unit, trend, color }) => {
//   const styles = {
//     rose: "bg-rose-50 text-rose-600 border-rose-100 shadow-rose-50",
//     emerald: "bg-emerald-50 text-emerald-600 border-emerald-100 shadow-emerald-50",
//     blue: "bg-blue-50 text-blue-600 border-blue-100 shadow-blue-50"
//   };
//   return (
//     <div className="bg-white p-7 rounded-[2.5rem] border border-slate-200/60 shadow-sm transition-all hover:shadow-xl hover:scale-105 group">
//       <div className="flex justify-between items-start mb-6">
//         <div className={`p-4 rounded-2xl border ${styles[color]} transition-transform group-hover:rotate-6`}><Heart size={22} /></div>
//         <span className={`text-[10px] font-black px-3 py-1.5 rounded-full border tracking-tighter ${styles[color]}`}>{trend}</span>
//       </div>
//       <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">{label}</p>
//       <div className="flex items-baseline gap-1">
//         <span className="text-3xl font-black text-slate-800 tracking-tighter">{value}</span>
//         <span className="text-slate-400 font-bold text-sm uppercase">{unit}</span>
//       </div>
//     </div>
//   );
// };

// const TimelineItem = ({ date, title, color }) => (
//   <div className="flex gap-5 relative z-10 group">
//     <div className={`h-[24px] w-[24px] rounded-full border-[5px] border-slate-900 ${color} shadow-sm transition-transform group-hover:scale-125`}></div>
//     <div>
//       <p className="text-[10px] uppercase font-black text-slate-500 tracking-widest mb-1">{date}</p>
//       <p className="text-[15px] font-bold text-slate-200 leading-tight">{title}</p>
//     </div>
//   </div>
// );

// export default HealthMatePro;


















import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import UploadReport from './UploadReport'; 
import VitalsForm from "./VitalsForm";
import VitalsReport from "./VitalsReport";
import MedicalReport from "./MedicalReport";

import {
  LayoutDashboard,
  FileUp,
  History,
  Heart,
  Settings,
  Bell,
  Search,
  ArrowUpRight,
  ShieldCheck,
  Stethoscope,
  Menu,
  LogOut, // Added LogOut icon
} from "lucide-react";

const HealthMatePro = () => {
  const [activePage, setActivePage] = useState("dashboard"); 
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setSidebarOpen] = useState(false); 
  const navigate = useNavigate();
  const [vitals, setVitals] = useState([]);
  const [medicalReports, setMedicalReports] = useState([]);
  const [userName, setUserName] = useState("User"); 

  const port = import.meta.env.VITE_PORT || "http://localhost:8000" 

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch(`${port}/user/dashboard`, {
          method: "GET",
          credentials: "include",
        });
        
        const data = await res.json(); 
        
        if (res.status === 401) {
          navigate("/login");
        } else {
          setUserName(data.user.userName || "User"); 
          setLoading(false);
        }
      } catch (error) {
        navigate("/login");
      }
    };
    checkAuth();
  }, [navigate]);

  // Logout 
  const handleLogout = async () => {
    try {
      const res = await fetch(`${port}/user/logout`, {
        method: "POST", 
        credentials: "include",
      });

      if (res.ok) {
        navigate("/login");
      } else {
        console.error("Logout failed");
      }
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  // Fetch Vitals 
  useEffect(() => {
    if (activePage === "vitalsreport") {
      fetch(`${port}/user/getvitals`, {
        credentials: "include",
      })
        .then(res => res.json())
        .then(data => {
          setVitals(data.data || []);
        })
        .catch(err => console.error(err));
    }
  }, [activePage]);

  // Fetch Medical Reports
  useEffect(() => {
    if (activePage === "medicalreport") {
      fetch(`${port}/user/get-file`, {
        credentials: "include",
      })
        .then(res => res.json())
        .then(data => {
          console.log("Medical API Response:", data);
          setMedicalReports(data.files || []);
        })
        .catch(err => console.error("Medical Report Fetch Error:", err));
    }
  }, [activePage]);

  // --- Loading Screen ---
  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-[#F8FAFC]">
      <div className="flex flex-col items-center gap-4">
        <Heart className="text-indigo-600 animate-pulse w-12 h-12" />
        <p className="font-bold text-slate-400 text-sm uppercase tracking-widest">Loading Dashboard...</p>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F8FAFC] font-sans antialiased text-slate-900">
      
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* --- Sidebar Navigation --- */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 p-6 flex flex-col transform transition-transform lg:relative lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="h-10 w-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
            <Heart className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-black tracking-tight text-slate-800">HealthMate</span>
        </div>

        <nav className="flex-1 space-y-2">
          <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" active={activePage === "dashboard"} onClick={() => {setActivePage("dashboard"); setSidebarOpen(false);}} />
          <NavItem icon={<FileUp size={20} />} label="Upload Report" active={activePage === "upload"} onClick={() => {setActivePage("upload"); setSidebarOpen(false);}} />
          <NavItem icon={<FileUp size={20} />} label="Check Vitals" active={activePage === "vitalsform"} onClick={() => {setActivePage("vitalsform"); setSidebarOpen(false);}} />
          <NavItem icon={<FileUp size={20} />} label="Vitals Report" active={activePage === "vitalsreport"} onClick={() => {setActivePage("vitalsreport"); setSidebarOpen(false);}} />
          <NavItem
            icon={<History size={20} />}
            label="Check Medical Report"
            active={activePage === "medicalreport"}
            onClick={() => {
              setActivePage("medicalreport");
              setSidebarOpen(false);
            }}
          />
          <NavItem icon={<Stethoscope size={20} />} label="Consultation" active={activePage === "doctor"} onClick={() => {setActivePage("doctor"); setSidebarOpen(false);}} />
        </nav>

        {/* --- Logout & Tips Section --- */}
        <div className="mt-auto space-y-4">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-5 py-4 rounded-2xl cursor-pointer transition-all text-rose-500 hover:bg-rose-50 font-bold"
          >
            <LogOut size={20} /> <span>Logout</span>
          </button>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">Pro Tip:</p>
            <p className="text-xs text-slate-600 leading-relaxed">Always upload clear photos of your reports for better AI results.</p>
          </div>
        </div>
      </aside>

      {/* --- Main Content Area --- */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden">
        
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-20 border-b border-slate-200 px-4 md:px-8 py-4 flex justify-between items-center">
          <button className="p-2 lg:hidden text-slate-600 hover:bg-slate-100 rounded-lg" onClick={() => setSidebarOpen(true)}>
            <Menu size={24} />
          </button>
          
          <div className="relative w-full max-w-md hidden sm:block mx-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input type="text" placeholder="Search records..." className="w-full pl-10 pr-4 py-2 bg-slate-100 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 bg-slate-50 rounded-full relative">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-10 w-10 rounded-full border-2 border-indigo-100 overflow-hidden cursor-pointer hover:scale-105 transition-transform">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
            </div>
          </div>
        </header>

        {/* Dynamic Pages */}
        <div className="p-4 md:p-8 max-w-6xl mx-auto">
          {activePage === "dashboard" ? (
            <DashboardView setActivePage={setActivePage} userName={userName} /> 
          ) : activePage === "upload" ? (
            <UploadReport onBack={() => setActivePage("dashboard")} />
          ) : activePage === "vitalsreport" ? (
            <VitalsReport
              reports={vitals}
              onBack={() => setActivePage("dashboard")}
            />
          ) : activePage === "vitalsform" ? (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <VitalsForm onBack={() => setActivePage("dashboard")} />
            </div>
          ) : activePage === "medicalreport" ? (
            <div>
                {medicalReports?.length > 0 ? (
                medicalReports.map((item) => (
                  <MedicalReport
                    key={item._id}
                    report={item}
                    onBack={() => setActivePage("dashboard")}
                  />
                ))
              ) : (
                <div className="h-64 flex items-center justify-center text-slate-400 border border-dashed border-slate-200 rounded-2xl">
                  No Medical Reports Found
                </div>
              )}
            </div>
          ) : (
            <div className="h-64 flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-200 rounded-[2rem]">
              <Settings className="w-12 h-12 mb-2 opacity-20" />
              <p className="font-medium">
                {activePage.charAt(0).toUpperCase() + activePage.slice(1)} Page Coming Soon
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

// --- Sub-Component: Dashboard Content ---
const DashboardView = ({ setActivePage, userName }) => (
  <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-700">
    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Health Dashboard</h1>
        <p className="text-slate-500 font-medium">Welcome back, {userName}</p>
      </div>
      <button 
        onClick={() => setActivePage("upload")} 
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3.5 rounded-2xl font-bold shadow-xl shadow-indigo-100 flex items-center gap-2 transition-all hover:scale-105 active:scale-95"
      >
        <FileUp size={20} /> Upload New Report
      </button>
    </div>

    {/* Vitals Grid */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <VitalCard label="Heart Rate" value="72" unit="bpm" trend="Normal" color="rose" />
      <VitalCard label="Glucose Level" value="98" unit="mg/dL" trend="Stable" color="emerald" />
      <VitalCard label="Blood Pressure" value="118/79" unit="mmHg" trend="Optimal" color="blue" />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* AI Analysis Card */}
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-8 relative">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-bold text-xl text-slate-800">Latest AI Analysis</h3>
            <button className="text-indigo-600 text-sm font-black flex items-center gap-1 hover:bg-indigo-50 px-3 py-1 rounded-lg transition-colors">FULL REPORT <ArrowUpRight size={16}/></button>
          </div>
          <div className="bg-indigo-50/40 rounded-3xl p-6 border border-indigo-100/50">
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck className="text-indigo-600" size={22} />
              <span className="text-[10px] font-black text-indigo-700 uppercase tracking-[2px]">Gemini Intelligence</span>
            </div>
            <p className="text-slate-700 text-lg leading-relaxed mb-6 font-medium italic">
              "Aapki reports normal hain. HDL level ko behtar karne ke liye rozana nuts ka istemal karein."
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="bg-white px-4 py-2 rounded-xl text-xs font-bold text-slate-600 border border-slate-200/50 shadow-sm">Eat Walnuts</span>
              <span className="bg-white px-4 py-2 rounded-xl text-xs font-bold text-slate-600 border border-slate-200/50 shadow-sm">Low Salt</span>
            </div>
          </div>
        </div>
      </div>

      {/* Activity Timeline */}
      <div className="space-y-6">
        <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden h-full">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full -mr-16 -mt-16"></div>
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2"><History size={18} className="text-indigo-400"/> Recent Activity</h3>
          <div className="space-y-8 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[1px] before:bg-slate-800">
            <TimelineItem date="Today" title="Sugar Level Added" color="bg-emerald-400" />
            <TimelineItem date="2 Mar" title="CBC Analysis" color="bg-indigo-400" />
            <TimelineItem date="28 Feb" title="Dr. Consultation" color="bg-amber-400" />
          </div>
        </div>
      </div>
    </div>
  </div>
);

// --- Small Reusable Components ---
const NavItem = ({ icon, label, active, onClick }) => (
  <div onClick={onClick} className={`flex items-center gap-3 px-5 py-4 rounded-2xl cursor-pointer transition-all ${active ? "bg-indigo-600 text-white shadow-xl shadow-indigo-100 scale-[1.02]" : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"}`}>
    {icon} <span className="font-bold text-[15px]">{label}</span>
  </div>
);

const VitalCard = ({ label, value, unit, trend, color }) => {
  const styles = {
    rose: "bg-rose-50 text-rose-600 border-rose-100 shadow-rose-50",
    emerald: "bg-emerald-50 text-emerald-600 border-emerald-100 shadow-emerald-50",
    blue: "bg-blue-50 text-blue-600 border-blue-100 shadow-blue-50"
  };
  return (
    <div className="bg-white p-7 rounded-[2.5rem] border border-slate-200/60 shadow-sm transition-all hover:shadow-xl hover:scale-105 group">
      <div className="flex justify-between items-start mb-6">
        <div className={`p-4 rounded-2xl border ${styles[color]} transition-transform group-hover:rotate-6`}><Heart size={22} /></div>
        <span className={`text-[10px] font-black px-3 py-1.5 rounded-full border tracking-tighter ${styles[color]}`}>{trend}</span>
      </div>
      <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">{label}</p>
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-black text-slate-800 tracking-tighter">{value}</span>
        <span className="text-slate-400 font-bold text-sm uppercase">{unit}</span>
      </div>
    </div>
  );
};

const TimelineItem = ({ date, title, color }) => (
  <div className="flex gap-5 relative z-10 group">
    <div className={`h-[24px] w-[24px] rounded-full border-[5px] border-slate-900 ${color} shadow-sm transition-transform group-hover:scale-125`}></div>
    <div>
      <p className="text-[10px] uppercase font-black text-slate-500 tracking-widest mb-1">{date}</p>
      <p className="text-[15px] font-bold text-slate-200 leading-tight">{title}</p>
    </div>
  </div>
);

export default HealthMatePro;