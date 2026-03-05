import React, { useState } from 'react';
import { Search, Bell, ChevronDown, Menu, LogOut, UserCircle } from 'lucide-react';
import { Notification } from '@/types';
import { cn } from '@/lib/utils';
import { Module } from '@/types';

const moduleLabels: Record<Module, string> = {
  dashboard: 'Dashboard',
  portal: 'Portal Karyawan',
  absensi: 'Absensi',
  karyawan: 'Karyawan',
  payroll: 'Payroll',
  kasbon: 'Kasbon',
  reward: 'Reward',
  pengaturan: 'Pengaturan',
};

interface HeaderProps {
  onToggleSidebar: () => void;
  notifications: Notification[];
  onMarkNotificationRead: (id: string) => void;
  activeModule: Module;
}

export const Header: React.FC<HeaderProps> = ({
  onToggleSidebar,
  notifications,
  onMarkNotificationRead,
  activeModule,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header
      className="flex items-center justify-between px-6 py-3 border-b border-white/5 relative z-30"
      style={{ background: '#161B22' }}
    >
      {/* Left */}
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="text-white/50 hover:text-white/80 transition-colors p-1.5 rounded-lg hover:bg-white/5"
        >
          <Menu size={18} />
        </button>

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm">
          <span className="text-white/30">HRD Pro</span>
          <span className="text-white/20">/</span>
          <span className="text-white/70 font-medium">{moduleLabels[activeModule]}</span>
        </div>
      </div>

      {/* Center - Search */}
      <div className="flex-1 max-w-md mx-8">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type="text"
            placeholder="Cari karyawan, dokumen..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/8 rounded-lg pl-9 pr-4 py-2 text-sm text-white/70 placeholder-white/25 focus:outline-none focus:border-indigo-500/50 focus:bg-white/8 transition-all"
          />
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => { setShowNotifications(!showNotifications); setShowUserMenu(false); }}
            className="relative p-2 text-white/50 hover:text-white/80 transition-colors rounded-lg hover:bg-white/5"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-indigo-500 rounded-full text-[9px] text-white flex items-center justify-center font-medium">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 top-full mt-2 w-80 rounded-xl border border-white/8 overflow-hidden shadow-2xl z-50"
              style={{ background: '#1C2128' }}>
              <div className="px-4 py-3 border-b border-white/5 flex items-center justify-between">
                <span className="text-sm font-semibold text-white/80" style={{ fontFamily: 'Syne, sans-serif' }}>Notifikasi</span>
                <span className="text-xs text-indigo-400">{unreadCount} baru</span>
              </div>
              <div className="max-h-80 overflow-y-auto scrollbar-thin">
                {notifications.map(notif => (
                  <div
                    key={notif.id}
                    onClick={() => onMarkNotificationRead(notif.id)}
                    className={cn(
                      'px-4 py-3 border-b border-white/5 cursor-pointer hover:bg-white/3 transition-colors',
                      !notif.read && 'bg-indigo-500/5'
                    )}
                  >
                    <div className="flex items-start gap-2">
                      <div className={cn(
                        'w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0',
                        notif.type === 'success' ? 'bg-emerald-400' :
                        notif.type === 'warning' ? 'bg-amber-400' :
                        notif.type === 'error' ? 'bg-rose-400' : 'bg-indigo-400'
                      )} />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-white/80">{notif.title}</p>
                        <p className="text-xs text-white/40 mt-0.5 leading-relaxed">{notif.message}</p>
                        <p className="text-[10px] text-white/25 mt-1">{notif.time}</p>
                      </div>
                      {!notif.read && <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0 mt-1" />}
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-4 py-2 text-center">
                <button className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
                  Lihat semua notifikasi
                </button>
              </div>
            </div>
          )}
        </div>

        {/* User Avatar */}
        <div className="relative">
          <button
            onClick={() => { setShowUserMenu(!showUserMenu); setShowNotifications(false); }}
            className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-white/5 transition-colors"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <span className="text-white text-xs font-medium">A</span>
            </div>
            <span className="text-sm text-white/60 hidden sm:block">Admin</span>
            <ChevronDown size={14} className="text-white/30" />
          </button>

          {showUserMenu && (
            <div className="absolute right-0 top-full mt-2 w-48 rounded-xl border border-white/8 overflow-hidden shadow-2xl z-50"
              style={{ background: '#1C2128' }}>
              <div className="px-4 py-3 border-b border-white/5">
                <p className="text-sm font-medium text-white/80">Admin User</p>
                <p className="text-xs text-white/40">admin@hrdpro.id</p>
              </div>
              <div className="py-1">
                <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-white/60 hover:text-white/80 hover:bg-white/5 transition-colors">
                  <UserCircle size={15} />
                  Profil Saya
                </button>
                <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors">
                  <LogOut size={15} />
                  Keluar
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Overlay */}
      {(showNotifications || showUserMenu) && (
        <div
          className="fixed inset-0 z-20"
          onClick={() => { setShowNotifications(false); setShowUserMenu(false); }}
        />
      )}
    </header>
  );
};
