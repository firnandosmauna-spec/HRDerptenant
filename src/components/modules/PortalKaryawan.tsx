import React, { useState } from 'react';
import { Download, Calendar, Wallet, Clock, FileText, CheckCircle, Pin, Send, ChevronDown } from 'lucide-react';
import { formatCurrency } from '@/data/mockData';
import { toast } from 'sonner';

const announcements = [
  { id: 1, title: 'Libur Nasional - Hari Kemerdekaan', content: 'Menginformasikan bahwa tanggal 17 Agustus 2024 adalah hari libur nasional. Kantor akan tutup.', date: '10 Jan 2024', pinned: true },
  { id: 2, title: 'Evaluasi Kinerja Q4 2023', content: 'Proses evaluasi kinerja Q4 2023 akan dimulai pada tanggal 20 Januari 2024. Harap persiapkan dokumen yang diperlukan.', date: '8 Jan 2024', pinned: true },
  { id: 3, title: 'Update Sistem BPJS', content: 'Perubahan iuran BPJS Ketenagakerjaan akan berlaku mulai Februari 2024. Detail akan diinformasikan via email.', date: '5 Jan 2024', pinned: false },
];

const leaveTypes = ['Cuti Tahunan', 'Cuti Sakit', 'Cuti Melahirkan', 'Cuti Darurat', 'Cuti Bersama'];

export const PortalKaryawan: React.FC = () => {
  const [showLeaveForm, setShowLeaveForm] = useState(false);
  const [leaveType, setLeaveType] = useState('');
  const [leaveStart, setLeaveStart] = useState('');
  const [leaveEnd, setLeaveEnd] = useState('');
  const [leaveReason, setLeaveReason] = useState('');

  const handleLeaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leaveType || !leaveStart || !leaveEnd || !leaveReason) {
      toast.error('Lengkapi semua field terlebih dahulu');
      return;
    }
    toast.success('Permohonan cuti berhasil diajukan!');
    setShowLeaveForm(false);
    setLeaveType('');
    setLeaveStart('');
    setLeaveEnd('');
    setLeaveReason('');
  };

  return (
    <div className="p-6 space-y-6">
      <div className="animate-fade-slide-up">
        <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>Portal Karyawan</h1>
        <p className="text-white/40 text-sm mt-1">Self-service HR — kelola informasi dan pengajuan Anda</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Employee Card */}
        <div className="lg:col-span-1">
          <div className="glass-card rounded-2xl p-5 animate-fade-slide-up stagger-1">
            <div className="flex items-center gap-4 mb-5">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80"
                  alt="Avatar"
                  className="w-14 h-14 rounded-xl object-cover border-2 border-indigo-500/30"
                />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[#161B22]" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>Siti Rahayu</h2>
                <p className="text-xs text-indigo-400">HR Manager</p>
                <p className="text-xs text-white/40">Human Resources</p>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between py-2 border-b border-white/5">
                <span className="text-xs text-white/40">NIK</span>
                <span className="text-xs text-white/70 mono">327123456789</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-white/5">
                <span className="text-xs text-white/40">Mulai Kerja</span>
                <span className="text-xs text-white/70">1 Juli 2019</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-white/5">
                <span className="text-xs text-white/40">Gaji Pokok</span>
                <span className="text-xs text-white/70 mono">{formatCurrency(15000000)}</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-xs text-white/40">Email</span>
                <span className="text-xs text-white/70">siti@hrdpro.id</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                onClick={() => toast.success('Slip gaji sedang diunduh...')}
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-medium hover:bg-indigo-500/20 transition-all"
              >
                <Download size={13} />
                Slip Gaji
              </button>
              <button
                onClick={() => setShowLeaveForm(true)}
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-medium hover:bg-emerald-500/20 transition-all"
              >
                <Calendar size={13} />
                Ajukan Cuti
              </button>
            </div>
          </div>

          {/* Leave Balance */}
          <div className="glass-card rounded-2xl p-5 mt-4 animate-fade-slide-up stagger-2">
            <h3 className="text-sm font-semibold text-white/80 mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>Saldo Cuti</h3>
            <div className="space-y-3">
              {[
                { type: 'Cuti Tahunan', used: 5, total: 12, color: 'bg-indigo-500' },
                { type: 'Cuti Sakit', used: 2, total: 10, color: 'bg-amber-500' },
                { type: 'Cuti Darurat', used: 1, total: 3, color: 'bg-rose-500' },
              ].map((leave) => (
                <div key={leave.type}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs text-white/60">{leave.type}</span>
                    <span className="text-xs text-white/40 mono">{leave.used}/{leave.total}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/5">
                    <div
                      className={`h-full rounded-full ${leave.color} transition-all`}
                      style={{ width: `${(leave.used / leave.total) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Kasbon Status */}
          <div className="glass-card rounded-2xl p-5 mt-4 animate-fade-slide-up stagger-3">
            <h3 className="text-sm font-semibold text-white/80 mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>Status Kasbon</h3>
            <div className="flex items-center gap-3 mb-3">
              <Wallet size={16} className="text-amber-400" />
              <div>
                <p className="text-sm font-semibold text-white mono">{formatCurrency(5000000)}</p>
                <p className="text-xs text-white/40">Total kasbon aktif</p>
              </div>
            </div>
            <div className="mb-2">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs text-white/40">Terbayar</span>
                <span className="text-xs text-white/60 mono">{formatCurrency(2000000)} / {formatCurrency(5000000)}</span>
              </div>
              <div className="h-2 rounded-full bg-white/5">
                <div className="h-full rounded-full bg-amber-500 transition-all" style={{ width: '40%' }} />
              </div>
            </div>
            <p className="text-xs text-white/30 mt-2">3 cicilan tersisa @ {formatCurrency(1000000)}/bulan</p>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-2 space-y-4">
          {/* Announcements */}
          <div className="glass-card rounded-2xl p-5 animate-fade-slide-up stagger-2">
            <div className="flex items-center gap-2 mb-4">
              <Pin size={15} className="text-indigo-400" />
              <h3 className="text-sm font-semibold text-white/80" style={{ fontFamily: 'Syne, sans-serif' }}>Pengumuman</h3>
            </div>
            <div className="space-y-3">
              {announcements.map((ann) => (
                <div key={ann.id} className={`p-4 rounded-xl border transition-all ${ann.pinned ? 'border-indigo-500/20 bg-indigo-500/5' : 'border-white/5 bg-white/2'}`}>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {ann.pinned && <Pin size={11} className="text-indigo-400 flex-shrink-0 mt-0.5" />}
                      <p className="text-sm font-medium text-white/80">{ann.title}</p>
                    </div>
                    <span className="text-xs text-white/30 flex-shrink-0">{ann.date}</span>
                  </div>
                  <p className="text-xs text-white/50 mt-1.5 leading-relaxed">{ann.content}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Leave Request Form */}
          {showLeaveForm && (
            <div className="glass-card rounded-2xl p-5 animate-fade-slide-up border border-indigo-500/20">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Calendar size={15} className="text-indigo-400" />
                  <h3 className="text-sm font-semibold text-white/80" style={{ fontFamily: 'Syne, sans-serif' }}>Pengajuan Cuti</h3>
                </div>
                <button
                  onClick={() => setShowLeaveForm(false)}
                  className="text-xs text-white/30 hover:text-white/60 transition-colors"
                >
                  Tutup
                </button>
              </div>
              <form onSubmit={handleLeaveSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-white/50 mb-1.5 block">Jenis Cuti</label>
                    <div className="relative">
                      <select
                        value={leaveType}
                        onChange={(e) => setLeaveType(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/80 focus:outline-none focus:border-indigo-500/50 appearance-none"
                      >
                        <option value="">Pilih jenis cuti</option>
                        {leaveTypes.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                      <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-white/50 mb-1.5 block">Tanggal Mulai</label>
                    <input
                      type="date"
                      value={leaveStart}
                      onChange={(e) => setLeaveStart(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/80 focus:outline-none focus:border-indigo-500/50 [color-scheme:dark]"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-white/50 mb-1.5 block">Tanggal Selesai</label>
                    <input
                      type="date"
                      value={leaveEnd}
                      onChange={(e) => setLeaveEnd(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/80 focus:outline-none focus:border-indigo-500/50 [color-scheme:dark]"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-white/50 mb-1.5 block">Keterangan</label>
                    <textarea
                      value={leaveReason}
                      onChange={(e) => setLeaveReason(e.target.value)}
                      placeholder="Alasan pengajuan cuti..."
                      rows={1}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/80 placeholder-white/25 focus:outline-none focus:border-indigo-500/50 resize-none"
                    />
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium transition-all active:scale-95"
                  >
                    <Send size={14} />
                    Ajukan Cuti
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowLeaveForm(false)}
                    className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 text-sm font-medium transition-all"
                  >
                    Batal
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Recent Activities */}
          <div className="glass-card rounded-2xl p-5 animate-fade-slide-up stagger-4">
            <div className="flex items-center gap-2 mb-4">
              <Clock size={15} className="text-white/40" />
              <h3 className="text-sm font-semibold text-white/80" style={{ fontFamily: 'Syne, sans-serif' }}>Riwayat Saya</h3>
            </div>
            <div className="space-y-2">
              {[
                { label: 'Payroll Desember 2023', amount: formatCurrency(15900000), status: 'Diterima', date: '31 Des 2023', icon: FileText, color: 'text-emerald-400' },
                { label: 'Cuti Tahunan - 2 hari', amount: '2 hari', status: 'Disetujui', date: '18 Des 2023', icon: Calendar, color: 'text-indigo-400' },
                { label: 'Kasbon disetujui', amount: formatCurrency(5000000), status: 'Aktif', date: '5 Jan 2024', icon: Wallet, color: 'text-amber-400' },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                        <Icon size={14} className={item.color} />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-white/70">{item.label}</p>
                        <p className="text-[10px] text-white/30">{item.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-medium text-white/70 mono">{item.amount}</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <CheckCircle size={10} className="text-emerald-400" />
                        <p className="text-[10px] text-emerald-400">{item.status}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
