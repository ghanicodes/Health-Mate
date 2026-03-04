import React, { useState } from 'react';
import { ArrowLeft, Activity, AlertCircle, Loader2 } from "lucide-react"; // Loader2 import kiya

const VitalsForm = ({ onBack }) => {
  const [formData, setFormData] = useState({
    patientName: '',
    age: '',
    gender: 'male',
    date: new Date().toISOString().split('T')[0],
    systolic: '',
    diastolic: '',
    sugarValue: '',
    sugarUnit: 'mg/dL',
    weightValue: '',
    weightUnit: 'kg',
    heartRate: '',
    tempValue: '',
    tempUnit: 'F',
    notes: ''
  });

  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false); // Loading state add ki

  const port = import.meta.env.VITE_PORT || "http://localhost:8000" 
    
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError(''); 
  };
  
const handleSubmit = async (e) => {
  e.preventDefault();

  // Validation Logic
  const { systolic, diastolic, sugarValue, weightValue, heartRate, tempValue } = formData;
  if (!systolic && !diastolic && !sugarValue && !weightValue && !heartRate && !tempValue) {
    setError("Please fill at least one vital sign.");
    return;
  }

  setIsSubmitting(true); // Loading start

  try {
    const response = await fetch(`${port}/user/addVitals`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
      credentials: "include", 
    });

    const result = await response.json();

    if (response.ok) {
      alert("Vitals saved successfully!");
      onBack(); 
    } else {
      setError(result.message || "Something went wrong.");
    }
  } catch (err) {
    setError("Failed to connect to server.");
  } finally {
    setIsSubmitting(false); // Loading khatam
  }
};

  return (
    <div className="max-w-2xl mx-auto py-2">
      {/* Back Button */}
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 mb-3 transition-colors font-semibold text-xs"
      >
        <ArrowLeft size={16} /> Back to Dashboard
      </button>

      <div className="bg-white shadow-xl shadow-slate-200/50 rounded-[2rem] border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="bg-indigo-600 p-4 flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-lg">
            <Activity className="text-white" size={18} />
          </div>
          <div>
            <h2 className="text-white text-md font-bold tracking-tight">Vitals Entry</h2>
            <p className="text-indigo-100 text-[9px] uppercase font-bold tracking-widest">Medical Record System</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          
          {/* Error Message */}
          {error && (
            <div className="bg-rose-50 border border-rose-200 text-rose-600 p-3 rounded-xl flex items-center gap-2 text-xs font-bold animate-pulse">
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          {/* Section 1: Patient Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Patient Name *</label>
              <input 
                type="text" name="patientName" required 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                placeholder="Full Name"
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Age *</label>
              <input 
                type="number" name="age" required min="0" max="120"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="Years"
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Gender *</label>
              <select name="gender" required className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2 text-sm outline-none cursor-pointer" onChange={handleChange}>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-rose-50/50 border border-rose-100 p-3 rounded-2xl">
              <label className="block text-[10px] font-bold text-rose-700 uppercase mb-1.5 tracking-wide">Blood Pressure (mmHg)</label>
              <div className="flex items-center gap-2">
                <input type="number" name="systolic" placeholder="Systolic" className="w-full p-2 rounded-lg border border-rose-200 text-sm outline-none focus:ring-2 focus:ring-rose-500" onChange={handleChange} />
                <span className="text-rose-300 font-bold">/</span>
                <input type="number" name="diastolic" placeholder="Diastolic" className="w-full p-2 rounded-lg border border-rose-200 text-sm outline-none focus:ring-2 focus:ring-rose-500" onChange={handleChange} />
              </div>
            </div>

            <div className="bg-emerald-50/50 border border-emerald-100 p-3 rounded-2xl">
              <label className="block text-[10px] font-bold text-emerald-700 uppercase mb-1.5 tracking-wide">Sugar Level</label>
              <div className="flex gap-2">
                <input type="number" name="sugarValue" placeholder="Entry" className="w-full p-2 rounded-lg border border-emerald-200 text-sm outline-none focus:ring-2 focus:ring-emerald-500" onChange={handleChange} />
                <select name="sugarUnit" className="bg-white border border-emerald-200 rounded-lg p-1.5 text-[10px] font-bold" onChange={handleChange}>
                  <option value="mg/dL">mg/dL</option>
                  <option value="mmol/L">mmol/L</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Weight</label>
              <div className="flex gap-1">
                <input type="number" name="weightValue" placeholder="70" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500" onChange={handleChange} />
                <select name="weightUnit" className="bg-transparent text-[10px] font-bold" onChange={handleChange}>
                  <option value="kg">kg</option>
                  <option value="lbs">lbs</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Heart Rate</label>
              <input type="number" name="heartRate" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500" placeholder="BPM" onChange={handleChange} />
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Temp (°F)</label>
              <input type="number" name="tempValue" step="0.1" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500" placeholder="98.6" onChange={handleChange} />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Notes</label>
            <textarea 
              name="notes" rows="2" maxLength="500"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
              placeholder="Any specific symptoms..."
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="flex items-center justify-between pt-2">
             <input type="date" name="date" value={formData.date} className="text-[10px] font-bold text-slate-400 bg-slate-100 p-1.5 rounded-lg outline-none" onChange={handleChange} />
             
             <button 
                type="submit" 
                disabled={isSubmitting} // Jab loading ho tab button disable
                className={`bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-8 rounded-2xl shadow-lg shadow-indigo-100 transition-all text-xs flex items-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed scale-100' : 'hover:scale-105 active:scale-95'}`}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Save Record"
                )}
              </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default VitalsForm;