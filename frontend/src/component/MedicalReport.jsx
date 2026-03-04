import React from 'react';
import ReactMarkdown from 'react-markdown';
import { 
  User, 
  Calendar, 
  FileText, 
  BrainCircuit, 
  ExternalLink, 
  Clock, 
  ShieldCheck,
  Activity,
  Download
} from 'lucide-react';

const MedicalReport = ({ report }) => {
  // Agar report data na ho
  if (!report) return <div className="p-10 text-center font-bold">No Report Data Available</div>;

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 bg-[#f8fafc] min-h-screen">
      
      {/* --- TOP HEADER --- */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Medical Report Detail</h1>
          <p className="text-slate-500 flex items-center gap-2 mt-1">
            <Clock size={16} /> Created on {new Date(report.createdAt).toLocaleDateString('en-GB')}
          </p>
        </div>
        <div className="flex gap-3">
          <a 
            href={report.fileUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm"
          >
            <Download size={18} /> Download Original
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* --- LEFT COLUMN: PATIENT INFO & FILE PREVIEW --- */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Patient Profile Card */}
          <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-16 w-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
                <User size={32} />
              </div>
              <div>
                <h2 className="text-xl font-black text-slate-800 uppercase leading-none">{report.patientName}</h2>
                <span className="text-indigo-600 font-bold text-sm tracking-wide">ID: {report._id.slice(-6)}</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-slate-50 pb-3">
                <span className="text-slate-400 font-medium">Age</span>
                <span className="font-bold text-slate-700">{report.age} Years</span>
              </div>
              <div className="flex justify-between items-center border-b border-slate-50 pb-3">
                <span className="text-slate-400 font-medium">Gender</span>
                <span className="font-bold text-slate-700 capitalize">{report.gender}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400 font-medium">Date of Birth</span>
                <span className="font-bold text-slate-700">
                  {new Date(report.dob).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                </span>
              </div>
            </div>
          </div>

          {/* File Preview Card */}
          <div className="bg-slate-900 p-4 rounded-[2rem] shadow-xl overflow-hidden group">
            <p className="text-white/50 text-xs font-bold uppercase tracking-widest mb-3 ml-2">Original Document</p>
            <div className="relative rounded-2xl overflow-hidden aspect-[3/4] bg-slate-800">
              {report.fileType === "image" ? (
                <img 
                  src={report.fileUrl} 
                  alt="Medical Report" 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-white/30">
                  <FileText size={64} />
                  <p className="mt-2 font-bold italic">PDF Document</p>
                </div>
              )}
              <a 
                href={report.fileUrl} 
                target="_blank" 
                className="absolute inset-0 flex items-center justify-center bg-indigo-600/60 opacity-0 group-hover:opacity-100 transition-all backdrop-blur-sm cursor-pointer"
              >
                <div className="bg-white text-indigo-600 px-4 py-2 rounded-xl font-black flex items-center gap-2">
                  <ExternalLink size={18} /> View Full
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* --- RIGHT COLUMN: AI ANALYSIS --- */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* AI Summary Section */}
          <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
            <div className="bg-gradient-to-r from-indigo-50 to-white px-8 py-6 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-600 rounded-lg text-white">
                  <BrainCircuit size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-800">Professional AI Analysis</h3>
                  <p className="text-xs text-indigo-500 font-bold uppercase tracking-tighter">Medical Intelligence Engine v3.0</p>
                </div>
              </div>
              <div className="hidden sm:flex items-center gap-1 text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full text-xs font-bold">
                <ShieldCheck size={14} /> Verified Scan
              </div>
            </div>

            <div className="p-8">
              <div className="prose prose-slate max-w-none prose-p:text-slate-600 prose-headings:text-slate-800 prose-headings:font-black prose-strong:text-indigo-600">
                <ReactMarkdown>
                  {report.aiSummary || "Analysing document... Please wait."}
                </ReactMarkdown>
              </div>
            </div>
          </div>

          {/* Recommendations / Next Steps (Only if exists) */}
          {report.aiRecommendations && (
            <div className="bg-emerald-50 rounded-[2rem] p-8 border border-emerald-100">
              <div className="flex items-center gap-3 mb-4">
                <Activity className="text-emerald-600" size={24} />
                <h3 className="text-xl font-black text-emerald-900">Recommended Next Steps</h3>
              </div>
              <p className="text-emerald-800 leading-relaxed font-medium">
                {report.aiRecommendations}
              </p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
             <div className="bg-white p-6 rounded-3xl border border-slate-100 flex items-center gap-4">
                <div className="h-10 w-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                  <Clock size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">Last Updated</p>
                  <p className="font-bold text-slate-700 text-sm">{new Date(report.updatedAt).toLocaleTimeString()}</p>
                </div>
             </div>
             <div className="bg-white p-6 rounded-3xl border border-slate-100 flex items-center gap-4">
                <div className="h-10 w-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">Data Privacy</p>
                  <p className="font-bold text-slate-700 text-sm">AES-256 Encrypted</p>
                </div>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default MedicalReport;