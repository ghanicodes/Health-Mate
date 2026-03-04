import { useState } from "react";
import ReactMarkdown from "react-markdown";
import {
  Heart,
  Scale,
  Thermometer,
  ShieldCheck,
  Activity,
  Droplets,
  Wind,
  ArrowLeft,
  Calendar,
  Zap,
  ClipboardList,
  ChevronRight,
  User,
} from "lucide-react";

const VitalsReport = ({ reports = [], onBack }) => {
  const [selectedReport, setSelectedReport] = useState(null);

  if (!reports || reports.length === 0) {
    return <EmptyState onBack={onBack} />;
  }

  if (selectedReport) {
    return (
      <ReportDetail
        report={selectedReport}
        onBack={() => setSelectedReport(null)}
      />
    );
  }

  return (
    <ReportList
      reports={reports}
      onBack={onBack}
      onSelect={setSelectedReport}
    />
  );
};

const ReportList = ({ reports, onBack, onSelect }) => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-8 max-w-4xl mx-auto p-4">
      <button
        onClick={onBack}
        className="group flex items-center gap-2 text-slate-500 font-semibold hover:text-indigo-600 transition-all"
      >
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
        Back to Dashboard
      </button>

      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">Health History</h2>
        <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
          {reports.length} Reports
        </span>
      </div>

      <div className="grid gap-3">
        {reports.map((report) => (
          <div
            key={report._id}
            onClick={() => onSelect(report)}
            className="group cursor-pointer bg-white p-5 rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all flex justify-between items-center"
          >
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                <ClipboardList size={22} />
              </div>
              <div>
                <p className="font-bold text-slate-800 text-lg leading-tight">
                  {report.patientName || "Patient"}
                </p>
                <div className="flex items-center gap-2 mt-1 text-slate-400 text-sm">
                  <Calendar size={14} />
                  {new Date(report.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
                <span className="opacity-0 group-hover:opacity-100 text-indigo-500 text-sm font-bold transition-all transform translate-x-2 group-hover:translate-x-0">View Report</span>
                <ChevronRight size={20} className="text-slate-300 group-hover:text-indigo-500 transition-colors" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ReportDetail = ({ report, onBack }) => {
  const vitalsConfig = {
    heartRate: { label: "Heart Rate", icon: <Heart size={20}/>, color: "text-rose-600", bg: "bg-rose-50", unit: "bpm" },
    sugar: { label: "Blood Sugar", icon: <Zap size={20}/>, color: "text-amber-600", bg: "bg-amber-50", unit: "mg/dL" },
    weight: { label: "Body Weight", icon: <Scale size={20}/>, color: "text-indigo-600", bg: "bg-indigo-50", unit: "kg" },
    temperature: { label: "Body Temp", icon: <Thermometer size={20}/>, color: "text-orange-600", bg: "bg-orange-50", unit: "°F" },
    oxygen: { label: "SpO2", icon: <Wind size={20}/>, color: "text-emerald-600", bg: "bg-emerald-50", unit: "%" },
    bloodPressure: { label: "Blood Pressure", icon: <Droplets size={20}/>, color: "text-blue-600", bg: "bg-blue-50", unit: "mmHg" },
  };

  return (
    <div className="animate-in fade-in duration-500 space-y-6 pb-20 max-w-5xl mx-auto p-4">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-slate-500 font-bold hover:text-indigo-600 transition-colors"
      >
        <ArrowLeft size={18} />
        Back to List
      </button>

      {/* Header Card */}
      <div className="bg-slate-900 p-8 rounded-[2rem] text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
               <User size={32} className="text-indigo-300" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-black">{report.patientName || "Patient"}</h2>
              <p className="text-slate-400 font-medium flex items-center gap-2 mt-1">
                <Calendar size={16} /> Report for {new Date(report.date).toLocaleDateString()}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 px-4 py-2 rounded-xl self-start md:self-center">
            <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-sm font-bold uppercase tracking-wider">AI Analysis Complete</span>
          </div>
        </div>
        {/* Decorative background shape */}
        <div className="absolute -right-20 -top-20 h-64 w-64 bg-indigo-600/20 rounded-full blur-3xl" />
      </div>

      {/* Vitals Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.keys(vitalsConfig).map((key) => {
          const vital = report[key];
          if (!vital) return null;
          const config = vitalsConfig[key];
          const value = typeof vital === "object" ? vital.value : vital;

          return (
            <div
              key={key}
              className="bg-white p-6 rounded-[1.5rem] border border-slate-100 shadow-sm hover:border-indigo-100 transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2.5 rounded-xl ${config.bg} ${config.color}`}>
                  {config.icon}
                </div>
                <p className="font-bold text-slate-500 uppercase text-xs tracking-wider">{config.label}</p>
              </div>

              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black text-slate-800 tracking-tight">{value}</span>
                <span className="text-slate-400 font-bold text-sm uppercase">{config.unit}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* AI Summary Section */}
      <div className="bg-white rounded-[2rem] border border-slate-200 overflow-hidden shadow-sm">
        <div className="bg-indigo-50/50 px-8 py-5 border-b border-slate-100 flex items-center gap-3">
          <ShieldCheck className="text-indigo-600" size={24} />
          <h3 className="text-lg font-black text-slate-800">Health Insights</h3>
        </div>

        <div className="p-8 prose prose-slate max-w-none prose-headings:font-black prose-p:text-slate-600 prose-strong:text-indigo-600">
          <ReactMarkdown>
            {report.aiSummary || "No AI analysis available for this report."}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
};

const EmptyState = ({ onBack }) => (
  <div className="h-80 flex flex-col items-center justify-center bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200 max-w-2xl mx-auto my-10">
    <div className="h-20 w-20 bg-white rounded-3xl shadow-sm flex items-center justify-center mb-6">
      <Activity className="text-indigo-500" size={40} />
    </div>
    <h3 className="text-xl font-bold text-slate-800">No Vitals Found</h3>
    <p className="text-slate-500 mt-2 mb-6">Looks like we don't have any health data recorded yet.</p>

    <button
      onClick={onBack}
      className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 active:scale-95"
    >
      Go Back
    </button>
  </div>
);

export default VitalsReport;