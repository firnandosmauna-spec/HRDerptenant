import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { HRDApp } from "./components/HRDApp";

function App() {
  return (
    <Suspense fallback={
      <div className="h-screen flex items-center justify-center" style={{ background: '#0D1117' }}>
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500 flex items-center justify-center" style={{ boxShadow: '0 0 20px rgba(99,102,241,0.5)' }}>
            <span className="text-white font-bold text-lg" style={{ fontFamily: 'Syne, sans-serif' }}>H</span>
          </div>
          <p className="text-white/40 text-sm">Memuat HRD Pro...</p>
        </div>
      </div>
    }>
      <>
        <Routes>
          <Route path="/" element={<HRDApp />} />
          <Route path="*" element={<HRDApp />} />
        </Routes>
      </>
    </Suspense>
  );
}

export default App;
