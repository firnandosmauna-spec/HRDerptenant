import React, { useState } from 'react';
import { DollarSign, Download, ChevronDown, Loader2, CheckCircle, X } from 'lucide-react';
import { mockPayroll, formatCurrency } from '@/data/mockData';
import { PayrollRecord } from '@/types';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const StatusBadge: React.FC<{ status: PayrollRecord['status'] }> = ({ status }) => {
  const config = {
    pending: { label: 'Pending', color: 'bg-amber-500/10 border-amber-500/20 text-amber-300' },
    processed: { label: 'Diproses', color: 'bg-indigo-500/10 border-indigo-500/20 text-indigo-300' },
    paid: { label: 'Dibayar', color: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' },
  };
  const c = config[status];
  return <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${c.color}`}>{c.label}</span>;
};

const ProcessModal: React.FC<{ onClose: () => void; onComplete: () => void }> = ({ onClose, onComplete }) => {
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('');

  const steps = [
    'Memvalidasi data karyawan...',
    'Menghitung gaji pokok...',
    'Menambahkan tunjangan...',
    'Menghitung potongan & BPJS...',
    'Memproses kasbon...',
    'Menghasilkan slip gaji...',
    'Menyimpan ke database...',
  ];

  const startProcessing = () => {
    setProcessing(true);
    let stepIndex = 0;
    const interval = setInterval(() => {
      if (stepIndex < steps.length) {
        setCurrentStep(steps[stepIndex]);
        setProgress(Math.round(((stepIndex + 1) / steps.length) * 100));
        stepIndex++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          onComplete();
        }, 500);
      }
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="relative w-full max-w-md rounded-2xl border border-white/10 overflow-hidden animate-fade-slide-up" style={{ background: '#1C2128' }}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
          <h2 className="text-base font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>Proses Payroll</h2>
          {!processing && <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 text-white/50"><X size={16} /></button>}
        </div>
        <div className="p-5">
          {!processing ? (
            <>
              <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 mb-4">
                <p className="text-sm text-amber-300 font-medium mb-1">Konfirmasi Proses Payroll</p>
                <p className="text-xs text-white/50">Anda akan memproses payroll untuk <strong className="text-white/70">4 karyawan pending</strong> periode Januari 2024. Proses ini tidak dapat dibatalkan.</p>
              </div>
              <div className="flex gap-2">
                <button onClick={startProcessing} className="flex-1 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium transition-all">
                  Proses Sekarang
                </button>
                <button onClick={onClose} className="px-4 py-2.5 rounded-xl bg-white/5 text-white/60 text-sm transition-all">Batal</button>
              </div>
            </>
          ) : (
            <>
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-white/60">Memproses payroll...</span>
                  <span className="text-sm font-bold text-indigo-400 mono">{progress}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-white/50">
                {progress < 100 ? <Loader2 size={13} className="animate-spin text-indigo-400" /> : <CheckCircle size={13} className="text-emerald-400" />}
                <span>{currentStep || 'Menginisialisasi...'}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const SlipGajiModal: React.FC<{ record: PayrollRecord; onClose: () => void }> = ({ record, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
    <div className="relative w-full max-w-md rounded-2xl border border-white/10 overflow-hidden animate-fade-slide-up" style={{ background: '#1C2128' }}>
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
        <h2 className="text-base font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>Slip Gaji</h2>
        <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 text-white/50"><X size={16} /></button>
      </div>
      <div className="p-5">
        <div className="text-center mb-4 pb-4 border-b border-white/5">
          <p className="text-xs text-white/40">HRD Pro — PT. Maju Bersama Indonesia</p>
          <p className="text-base font-bold text-white mt-1" style={{ fontFamily: 'Syne, sans-serif' }}>SLIP GAJI</p>
          <p className="text-xs text-indigo-400">Periode: Januari 2024</p>
        </div>
        <div className="mb-4 p-3 rounded-xl bg-white/3">
          <p className="text-sm font-semibold text-white">{record.employeeName}</p>
          <p className="text-xs text-white/40">{record.department}</p>
        </div>
        <div className="space-y-2.5">
          <div className="flex justify-between text-sm">
            <span className="text-white/50">Gaji Pokok</span>
            <span className="mono text-white/80">{formatCurrency(record.gajiPokok)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-white/50">Tunjangan</span>
            <span className="mono text-emerald-400">+{formatCurrency(record.tunjangan)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-white/50">Potongan</span>
            <span className="mono text-rose-400">-{formatCurrency(record.potongan)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-white/50">BPJS</span>
            <span className="mono text-rose-400">-{formatCurrency(record.bpjs)}</span>
          </div>
          {record.kasbon > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-white/50">Cicilan Kasbon</span>
              <span className="mono text-amber-400">-{formatCurrency(record.kasbon)}</span>
            </div>
          )}
          <div className="pt-2.5 border-t border-white/10 flex justify-between">
            <span className="text-sm font-bold text-white">Total Bersih</span>
            <span className="text-base font-bold text-indigo-400 mono">{formatCurrency(record.totalBersih)}</span>
          </div>
        </div>
      </div>
      <div className="px-5 py-4 border-t border-white/5">
        <button
          onClick={() => { toast.success('Slip gaji sedang diunduh...'); onClose(); }}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium transition-all"
        >
          <Download size={14} />
          Download PDF
        </button>
      </div>
    </div>
  </div>
);

export const Payroll: React.FC = () => {
  const [period, setPeriod] = useState('2024-01');
  const [showProcessModal, setShowProcessModal] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<PayrollRecord | null>(null);
  const [payrollData, setPayrollData] = useState(mockPayroll);

  const pendingCount = payrollData.filter(p => p.status === 'pending').length;
  const totalNet = payrollData.reduce((sum, p) => sum + p.totalBersih, 0);

  const handleProcessComplete = () => {
    setPayrollData(prev => prev.map(p => p.status === 'pending' ? { ...p, status: 'processed' as const } : p));
    setShowProcessModal(false);
    toast.success('Payroll berhasil diproses untuk semua karyawan!');
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-start justify-between animate-fade-slide-up">
        <div>
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>Payroll</h1>
          <p className="text-white/40 text-sm mt-1">Manajemen penggajian karyawan</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-xl pl-3 pr-8 py-2.5 text-sm text-white/70 focus:outline-none focus:border-indigo-500/50 appearance-none"
            >
              <option value="2024-01">Januari 2024</option>
              <option value="2023-12">Desember 2023</option>
              <option value="2023-11">November 2023</option>
            </select>
            <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none" />
          </div>
          {pendingCount > 0 && (
            <button
              onClick={() => setShowProcessModal(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium transition-all active:scale-95"
            >
              <DollarSign size={15} />
              Proses {pendingCount} Pending
            </button>
          )}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4 animate-fade-slide-up stagger-1">
        {[
          { label: 'Total Karyawan', value: payrollData.length, color: 'text-white/80' },
          { label: 'Sudah Diproses', value: payrollData.filter(p => p.status !== 'pending').length, color: 'text-emerald-400' },
          { label: 'Total Pengeluaran', value: formatCurrency(totalNet), color: 'text-indigo-400' },
        ].map(({ label, value, color }) => (
          <div key={label} className="glass-card rounded-xl p-4">
            <p className={`text-xl font-bold mono ${color}`}>{value}</p>
            <p className="text-xs text-white/40 mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="glass-card rounded-2xl overflow-hidden animate-fade-slide-up stagger-2">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5" style={{ background: 'rgba(255,255,255,0.02)' }}>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Karyawan</th>
                <th className="text-right px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Gaji Pokok</th>
                <th className="text-right px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Tunjangan</th>
                <th className="text-right px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Potongan</th>
                <th className="text-right px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">BPJS</th>
                <th className="text-right px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Total Bersih</th>
                <th className="text-center px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Status</th>
                <th className="text-center px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {payrollData.map((record, i) => (
                <tr key={record.id} className={cn('border-b border-white/5 hover:bg-white/3 transition-colors', i % 2 === 1 && 'bg-white/1')}>
                  <td className="px-5 py-3.5">
                    <p className="text-sm font-medium text-white/80">{record.employeeName}</p>
                    <p className="text-xs text-white/40">{record.department}</p>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <span className="text-sm mono text-white/70">{formatCurrency(record.gajiPokok)}</span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <span className="text-sm mono text-emerald-400">+{formatCurrency(record.tunjangan)}</span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <span className="text-sm mono text-rose-400">-{formatCurrency(record.potongan + record.kasbon)}</span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <span className="text-sm mono text-amber-400">-{formatCurrency(record.bpjs)}</span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <span className="text-sm font-bold mono text-indigo-300">{formatCurrency(record.totalBersih)}</span>
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    <StatusBadge status={record.status} />
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    <button
                      onClick={() => setSelectedRecord(record)}
                      className="flex items-center gap-1.5 mx-auto px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/50 hover:text-white/80 text-xs transition-all"
                    >
                      <Download size={12} />
                      Slip
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showProcessModal && (
        <ProcessModal onClose={() => setShowProcessModal(false)} onComplete={handleProcessComplete} />
      )}
      {selectedRecord && (
        <SlipGajiModal record={selectedRecord} onClose={() => setSelectedRecord(null)} />
      )}
    </div>
  );
};
