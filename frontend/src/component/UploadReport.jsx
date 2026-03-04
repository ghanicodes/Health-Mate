import React, { useState } from 'react';
import { FileUp, User, Info, Users, Calendar, CheckCircle2, ArrowRight, AlertCircle } from 'lucide-react';

const UploadReport = ({ onBack }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [errors, setErrors] = useState({}); // Backend errors ke liye state
  const [patientInfo, setPatientInfo] = useState({
    patientName: '',
    age: '',
    gender: '',
    dob: ''
  });

    const port = import.meta.env.VITE_PORT || "http://localhost:8000" 

  const handleChange = (e) => {
    setPatientInfo({ ...patientInfo, [e.target.name]: e.target.value });
    // Jab user type karna shuru kare, toh us field ka error clear kar dein
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) setSelectedFile(file);
  };

  const handleProceedAnalysis = async (e) => {
    e.preventDefault();
    setErrors({}); // Pehle purane errors clear karein

    if (!selectedFile) return alert("Pehle report file select karein!");

    try {
      setUploading(true);
      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("patientName", patientInfo.patientName);
      formData.append("age", patientInfo.age);
      formData.append("gender", patientInfo.gender);
      formData.append("dob", patientInfo.dob);

      const res = await fetch(`${port}/user/upload`, {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      const data = await res.json();

      if (data.success) {
        alert("Report Uploaded Successfully!");
        onBack();
      } else {
        // Agar backend se validation errors aaye hain (Mongoose errors)
        if (data.errors) {
          setErrors(data.errors); // Backend se aane wala errors object set karein
        } else {
          alert("Upload Failed: " + data.message);
        }
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Server error connection failed!");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-in slide-in-from-bottom-6 duration-700">
      <div className="mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Upload & Analyze</h1>
          <p className="text-slate-500 font-medium text-lg mt-2">AI automatically processes your documents.</p>
        </div>
        <button onClick={onBack} className="text-slate-400 font-bold hover:text-indigo-600 transition-colors">Back to Dashboard</button>
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-200 shadow-xl overflow-hidden">
        {/* Upload Zone */}
        <div className="p-8 md:p-12 bg-slate-50/50 border-b border-slate-100 text-center">
          <div className={`border-2 border-dashed rounded-[2rem] p-12 transition-all ${selectedFile ? 'border-emerald-400 bg-emerald-50/30' : 'border-slate-200 bg-white hover:border-indigo-300'}`}>
            {selectedFile ? (
              <div className="animate-in zoom-in-95">
                <CheckCircle2 className="text-emerald-500 w-12 h-12 mx-auto mb-4" />
                <p className="text-xl font-bold text-slate-800">{selectedFile.name}</p>
                <button onClick={() => setSelectedFile(null)} className="text-xs text-rose-500 font-black mt-4 uppercase tracking-widest hover:underline">Remove File</button>
              </div>
            ) : (
              <>
                <FileUp className="text-indigo-600 w-10 h-10 mx-auto mb-6 opacity-30" />
                <input type="file" accept="application/pdf,image/*" onChange={handleFileUpload} className="hidden" id="reportUpload" />
                <button onClick={() => document.getElementById("reportUpload").click()} className="bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-4 rounded-2xl font-bold shadow-xl flex items-center gap-3 mx-auto">
                  <FileUp size={24} /> Select Medical Report
                </button>
                <p className="text-xs text-slate-400 mt-6 font-bold uppercase tracking-[3px]">PDF, PNG, JPG (Max 10MB)</p>
              </>
            )}
          </div>
        </div>

        {/* Patient Form */}
        <div className="p-8 md:p-12">
          <form onSubmit={handleProceedAnalysis}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              <FormInput 
                label="Patient Name" 
                name="patientName" 
                icon={<User size={18}/>} 
                placeholder="Full Name" 
                onChange={handleChange} 
                error={errors.patientName} // Error pass kiya
              />

              <FormInput 
                label="Age" 
                name="age" 
                icon={<Info size={18}/>} 
                placeholder="E.g. 24" 
                type="number" 
                onChange={handleChange} 
                error={errors.age}
              />

              <div className="space-y-2">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Gender</label>
                <div className="relative">
                  <Users className={`absolute left-4 top-1/2 -translate-y-1/2 ${errors.gender ? 'text-rose-500' : 'text-slate-400'}`} size={18} />
                  <select 
                    name="gender" 
                    onChange={handleChange} 
                    className={`w-full pl-12 pr-4 py-4 bg-slate-50 border rounded-2xl outline-none focus:ring-4 font-medium appearance-none transition-all ${errors.gender ? 'border-rose-300 focus:ring-rose-50' : 'border-slate-100 focus:ring-indigo-50'}`}
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
                {errors.gender && <p className="text-rose-500 text-[10px] font-bold flex items-center gap-1 ml-1"><AlertCircle size={12}/> {errors.gender.message || errors.gender}</p>}
              </div>

              <FormInput 
                label="Date of Birth" 
                name="dob" 
                icon={<Calendar size={18}/>} 
                type="date" 
                onChange={handleChange} 
                error={errors.dob}
              />

            </div>

            <button 
              type="submit" 
              disabled={uploading || !selectedFile}
              className={`w-full mt-12 py-5 rounded-[1.5rem] font-black text-xl shadow-2xl transition-all flex items-center justify-center gap-3 ${
                uploading ? 'bg-slate-400' : 'bg-slate-900 hover:bg-indigo-600 text-white hover:-translate-y-1'
              }`}
            >
              {uploading ? "ANALYZING REPORT..." : "PROCEED TO ANALYSIS"}
              {!uploading && <ArrowRight size={24}/>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

// --- Updated FormInput with Error Handling ---
const FormInput = ({ label, icon, error, ...props }) => (
  <div className="space-y-2">
    <label className={`text-[11px] font-black uppercase tracking-widest ml-1 ${error ? 'text-rose-500' : 'text-slate-400'}`}>
      {label}
    </label>
    <div className="relative">
      <div className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${error ? 'text-rose-500' : 'text-slate-400'}`}>
        {icon}
      </div>
      <input 
        className={`w-full pl-12 pr-4 py-4 bg-slate-50 border rounded-2xl outline-none focus:ring-4 font-medium transition-all ${
          error ? 'border-rose-300 focus:ring-rose-50' : 'border-slate-100 focus:ring-indigo-50'
        }`} 
        {...props} 
      />
    </div>
    {/* Error Message Display */}
    {error && (
      <p className="text-rose-500 text-[10px] font-bold flex items-center gap-1 ml-1 animate-in fade-in slide-in-from-top-1">
        <AlertCircle size={12}/> {error.message || error}
      </p>
    )}
  </div>
);

export default UploadReport;