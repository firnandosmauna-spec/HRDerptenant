import React, { useState } from 'react';
import { Clock, MapPin, Filter, Download, RefreshCw, Search } from 'lucide-react';
import { mockAttendance } from '@/data/mockData';
import { AttendanceRecord } from '@/types';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const StatusBadge: React.FC<{ status: AttendanceRecord['status'] }> = ({ status }) => {
  const config = {
    hadir: { label: 'Hadir', dot: 'bg-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' },
    terlambat: { label: 'Terlambat', dot: 'bg-amber-400', bg: 'bg-amber-500/10 border-amber-500/20 text-amber-300' },
    izin: { label: 'Izin', dot: 'bg-sky-400', bg: 'bg-sky-500/10 border-sky-500/20 text-sky-300' },
    alpha: { label: 'Alpha', dot: 'bg-rose-400', bg: 'bg-rose-500/10 border-rose-500/20 text-rose-300' },
  };
  const c = config[status];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${c.bg}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
      {c.label}
    </span>
  );
};

export const Absensi: React.FC = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(mockAttendance);

  const departments = ['all', ...Array.from(new Set(mockAttendance.map(a => a.department)))];

  const filtered = attendance.filter(a => {
    const matchSearch = a.employeeName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || a.status === statusFilter;
    const matchDept = departmentFilter === 'all' || a.department === departmentFilter;
    return matchSearch && matchStatus && matchDept;
  });

  const handleClockOverride = () => {
    toast.success('Clock-in/out berhasil dicatat dengan lokasi GPS');
  };

  const stats = {
    hadir: attendance.filter(a => a.status === 'hadir').length,
    terlambat: attendance.filter(a => a.status === 'terlambat').length,
    izin: attendance.filter(a => a.status === 'izin').length,
    alpha: attendance.filter(a => a.status === 'alpha').length,
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-start justify-between animate-fade-slide-up">
        <div>
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>Absensi</h1>
          <p className="text-white/40 text-sm mt-1">Data kehadiran — Senin, 15 Januari 2024</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => toast.success('Data absensi diperbarui')}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white/60 text-xs hover:bg-white/10 transition-all"
          >
            <RefreshCw size={13} />
            Refresh
          </button>
          <button
            onClick={() => toast.success('File Excel sedang diunduh...')}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs hover:bg-indigo-500/20 transition-all"
          >
            <Download size={13} />
            Export
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3 animate-fade-slide-up stagger-1">
        {[
          { label: 'Hadir', value: stats.hadir, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
          { label: 'Terlambat', value: stats.terlambat, color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20' },
          { label: 'Izin', value: stats.izin, color: 'text-sky-400', bg: 'bg-sky-500/10 border-sky-500/20' },
          { label: 'Alpha', value: stats.alpha, color: 'text-rose-400', bg: 'bg-rose-500/10 border-rose-500/20' },
        ].map(stat => (
          <div key={stat.label} className={`glass-card rounded-xl p-4 border ${stat.bg}`}>
            <p className={`text-2xl font-bold ${stat.color} mono`}>{stat.value}</p>
            <p className="text-xs text-white/40 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Clock Override Panel */}
      <div className="glass-card rounded-2xl p-5 border border-indigo-500/10 animate-fade-slide-up stagger-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
              <Clock size={18} className="text-indigo-400" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white/80" style={{ fontFamily: 'Syne, sans-serif' }}>Panel Override Admin</h3>
              <p className="text-xs text-white/40">Catat kehadiran manual dengan stamp lokasi</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 text-xs text-white/40">
              <MapPin size={12} className="text-emerald-400" />
              <span>Kantor Pusat, Jakarta</span>
            </div>
            <button
              onClick={handleClockOverride}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-medium transition-all active:scale-95"
            >
              <Clock size={13} />
              Clock In/Out
            </button>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-3 animate-fade-slide-up stagger-3">
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type="text"
            placeholder="Cari karyawan..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white/70 placeholder-white/25 focus:outline-none focus:border-indigo-500/50"
          />
        </div>
        <div className="flex items-center gap-1.5 text-xs text-white/40">
          <Filter size={13} />
        </div>
        <select
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
          className="bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/70 focus:outline-none focus:border-indigo-500/50"
        >
          {departments.map(d => <option key={d} value={d}>{d === 'all' ? 'Semua Departemen' : d}</option>)}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/70 focus:outline-none focus:border-indigo-500/50"
        >
          <option value="all">Semua Status</option>
          <option value="hadir">Hadir</option>
          <option value="terlambat">Terlambat</option>
          <option value="izin">Izin</option>
          <option value="alpha">Alpha</option>
        </select>
      </div>

      {/* Table */}
      <div className="glass-card rounded-2xl overflow-hidden animate-fade-slide-up stagger-4">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5" style={{ background: 'rgba(255,255,255,0.02)' }}>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Karyawan</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Departemen</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Jam Masuk</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Jam Keluar</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Status</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Lokasi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((record, i) => (
                <tr
                  key={record.id}
                  className={cn(
                    'border-b border-white/5 hover:bg-white/3 transition-colors cursor-pointer',
                    i % 2 === 1 && 'bg-white/1'
                  )}
                >
                  <td className="px-5 py-3.5">
                    <span className="text-sm text-white/80 font-medium">{record.employeeName}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-sm text-white/50">{record.department}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-sm mono text-white/70">{record.clockIn}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-sm mono text-white/70">{record.clockOut}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={record.status} />
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-1.5 text-sm text-white/50">
                      {record.location !== '-' && <MapPin size={12} className="text-white/30" />}
                      {record.location}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="py-12 text-center text-white/30 text-sm">Tidak ada data yang ditemukan</div>
        )}
      </div>
    </div>
  );
};
