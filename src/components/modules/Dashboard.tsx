import React from 'react';
import {
  Users, UserCheck, UserX, DollarSign, CreditCard, Star,
  TrendingUp, Plus, Zap, ArrowUpRight, Activity
} from 'lucide-react';
import { formatCurrency, generateHeatmapData, mockEmployees, mockAttendance } from '@/data/mockData';
import { Module } from '@/types';

interface DashboardProps {
  onNavigate: (module: Module) => void;
}

const KPICard: React.FC<{
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ElementType;
  color: string;
  trend?: string;
  delay?: number;
}> = ({ title, value, subtitle, icon: Icon, color, trend, delay = 0 }) => (
  <div
    className="glass-card glass-card-hover rounded-2xl p-5 animate-fade-slide-up"
    style={{ animationDelay: `${delay}ms` }}
  >
    <div className="flex items-start justify-between mb-4">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
        <Icon size={18} className="text-white" />
      </div>
      {trend && (
        <div className="flex items-center gap-1 text-emerald-400 text-xs font-medium">
          <TrendingUp size={12} />
          {trend}
        </div>
      )}
    </div>
    <div>
      <p className="text-2xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>{value}</p>
      <p className="text-xs text-white/50 mt-1 font-medium">{title}</p>
      {subtitle && <p className="text-xs text-white/30 mt-0.5">{subtitle}</p>}
    </div>
  </div>
);

const heatmapData = generateHeatmapData();

const AttendanceHeatmap: React.FC = () => {
  const getColor = (percentage: number) => {
    if (percentage === 0) return 'bg-white/5';
    if (percentage < 50) return 'bg-amber-500/30';
    if (percentage < 80) return 'bg-emerald-500/40';
    return 'bg-emerald-500/70';
  };

  return (
    <div className="glass-card rounded-2xl p-5 animate-fade-slide-up stagger-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-white/80" style={{ fontFamily: 'Syne, sans-serif' }}>Heatmap Absensi</h3>
          <p className="text-xs text-white/40 mt-0.5">30 hari terakhir</p>
        </div>
        <div className="flex items-center gap-3 text-xs text-white/40">
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-white/5" /> Libur</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-500/70" /> Penuh</span>
        </div>
      </div>
      <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${Math.ceil(heatmapData.length / 5)}, 1fr)` }}>
        {heatmapData.map((day) => (
          <div
            key={day.date}
            className={`h-6 rounded-sm cursor-pointer transition-all hover:opacity-80 ${getColor(day.percentage)}`}
            title={`${day.date}: ${day.hadir}/${day.total} hadir (${day.percentage}%)`}
          />
        ))}
      </div>
    </div>
  );
};

const activityFeed = [
  { id: 1, action: 'Payroll Januari 2024 diproses', user: 'Siti Rahayu', time: '10 menit lalu', type: 'payroll', color: 'bg-indigo-500/20 text-indigo-300' },
  { id: 2, action: 'Karyawan baru bergabung', user: 'Indah Permata - Engineering', time: '2 jam lalu', type: 'employee', color: 'bg-emerald-500/20 text-emerald-300' },
  { id: 3, action: 'Kasbon disetujui', user: 'Siti Rahayu - Rp 5.000.000', time: '3 jam lalu', type: 'kasbon', color: 'bg-amber-500/20 text-amber-300' },
  { id: 4, action: 'Cuti diajukan', user: 'Dewi Kartika - 3 hari', time: '4 jam lalu', type: 'leave', color: 'bg-sky-500/20 text-sky-300' },
  { id: 5, action: 'Reward diberikan', user: 'Hendra Wijaya - Employee of Month', time: '1 hari lalu', type: 'reward', color: 'bg-purple-500/20 text-purple-300' },
];

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const activeEmployees = mockEmployees.filter(e => e.status === 'active').length;
  const hadirToday = mockAttendance.filter(a => a.status === 'hadir').length;
  const izinToday = mockAttendance.filter(a => a.status === 'izin' || a.status === 'alpha').length;
  const totalPayroll = 91710000;
  const kasbonAktif = 15000000;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="animate-fade-slide-up">
        <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
          Selamat Datang, Admin 👋
        </h1>
        <p className="text-white/40 text-sm mt-1">Ringkasan HR hari ini — Senin, 15 Januari 2024</p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <KPICard title="Total Karyawan" value={activeEmployees} icon={Users} color="bg-indigo-500/20" trend="+2 bulan ini" delay={0} />
        <KPICard title="Hadir Hari Ini" value={hadirToday} subtitle={`dari ${mockEmployees.length} karyawan`} icon={UserCheck} color="bg-emerald-500/20" delay={60} />
        <KPICard title="Izin / Alpha" value={izinToday} subtitle="hari ini" icon={UserX} color="bg-amber-500/20" delay={120} />
        <KPICard title="Payroll Bulan Ini" value={formatCurrency(totalPayroll)} icon={DollarSign} color="bg-purple-500/20" delay={180} />
        <KPICard title="Kasbon Aktif" value={formatCurrency(kasbonAktif)} subtitle="4 karyawan" icon={CreditCard} color="bg-rose-500/20" delay={240} />
        <KPICard title="Top Performer" value="Hendra W." subtitle="Employee of Month" icon={Star} color="bg-amber-500/20" delay={300} />
      </div>

      {/* Charts + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <AttendanceHeatmap />
        </div>

        {/* Activity Feed */}
        <div className="glass-card rounded-2xl p-5 animate-fade-slide-up stagger-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white/80" style={{ fontFamily: 'Syne, sans-serif' }}>
              Aktivitas Terbaru
            </h3>
            <Activity size={15} className="text-white/30" />
          </div>
          <div className="space-y-3">
            {activityFeed.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3">
                <div className={`px-2 py-0.5 rounded-md text-[10px] font-medium flex-shrink-0 mt-0.5 ${activity.color}`}>
                  {activity.type === 'payroll' ? 'Payroll' :
                    activity.type === 'employee' ? 'Karyawan' :
                    activity.type === 'kasbon' ? 'Kasbon' :
                    activity.type === 'leave' ? 'Cuti' : 'Reward'}
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-white/70 leading-relaxed">{activity.action}</p>
                  <p className="text-[10px] text-white/40 mt-0.5">{activity.user}</p>
                  <p className="text-[10px] text-white/25 mt-0.5">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="glass-card rounded-2xl p-5 animate-fade-slide-up stagger-6">
        <div className="flex items-center gap-2 mb-4">
          <Zap size={16} className="text-indigo-400" />
          <h3 className="text-sm font-semibold text-white/80" style={{ fontFamily: 'Syne, sans-serif' }}>Aksi Cepat</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            onClick={() => onNavigate('karyawan')}
            className="flex items-center justify-between p-4 rounded-xl border border-indigo-500/20 bg-indigo-500/5 hover:bg-indigo-500/10 hover:border-indigo-500/40 transition-all group"
          >
            <div className="flex items-center gap-3">
              <Plus size={16} className="text-indigo-400" />
              <span className="text-sm font-medium text-white/70 group-hover:text-white/90">Tambah Karyawan</span>
            </div>
            <ArrowUpRight size={14} className="text-white/30 group-hover:text-indigo-400 transition-colors" />
          </button>
          <button
            onClick={() => onNavigate('payroll')}
            className="flex items-center justify-between p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10 hover:border-emerald-500/40 transition-all group"
          >
            <div className="flex items-center gap-3">
              <DollarSign size={16} className="text-emerald-400" />
              <span className="text-sm font-medium text-white/70 group-hover:text-white/90">Proses Payroll</span>
            </div>
            <ArrowUpRight size={14} className="text-white/30 group-hover:text-emerald-400 transition-colors" />
          </button>
          <button
            onClick={() => onNavigate('kasbon')}
            className="flex items-center justify-between p-4 rounded-xl border border-amber-500/20 bg-amber-500/5 hover:bg-amber-500/10 hover:border-amber-500/40 transition-all group"
          >
            <div className="flex items-center gap-3">
              <CreditCard size={16} className="text-amber-400" />
              <span className="text-sm font-medium text-white/70 group-hover:text-white/90">Approve Kasbon</span>
            </div>
            <ArrowUpRight size={14} className="text-white/30 group-hover:text-amber-400 transition-colors" />
          </button>
        </div>
      </div>
    </div>
  );
};
