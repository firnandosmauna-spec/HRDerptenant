import React from 'react';
import { Module } from '@/types';
import {
  LayoutDashboard,
  User,
  Clock,
  Users,
  DollarSign,
  CreditCard,
  Trophy,
  Settings,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavItem {
  id: Module;
  label: string;
  icon: React.ElementType;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'portal', label: 'Portal Karyawan', icon: User },
  { id: 'absensi', label: 'Absensi', icon: Clock },
  { id: 'karyawan', label: 'Karyawan', icon: Users },
  { id: 'payroll', label: 'Payroll', icon: DollarSign },
  { id: 'kasbon', label: 'Kasbon', icon: CreditCard },
  { id: 'reward', label: 'Reward', icon: Trophy },
  { id: 'pengaturan', label: 'Pengaturan', icon: Settings },
];

interface SidebarProps {
  activeModule: Module;
  onModuleChange: (module: Module) => void;
  collapsed: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeModule, onModuleChange, collapsed }) => {
  return (
    <aside
      className={cn(
        'flex flex-col h-full transition-all duration-300 ease-in-out',
        'border-r border-white/5',
        collapsed ? 'w-16' : 'w-60'
      )}
      style={{ background: '#161B22' }}
    >
      {/* Logo */}
      <div className={cn(
        'flex items-center gap-3 px-4 py-5 border-b border-white/5',
        collapsed && 'justify-center px-2'
      )}>
        <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center flex-shrink-0"
          style={{ boxShadow: '0 0 16px rgba(99,102,241,0.4)' }}>
          <span className="text-white font-bold text-sm" style={{ fontFamily: 'Syne, sans-serif' }}>H</span>
        </div>
        {!collapsed && (
          <div>
            <p className="text-white font-bold text-sm leading-tight" style={{ fontFamily: 'Syne, sans-serif' }}>HRD Pro</p>
            <p className="text-[10px] text-white/40 leading-tight">Enterprise HR System</p>
          </div>
        )}
      </div>

      {/* Nav Items */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto scrollbar-thin">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeModule === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onModuleChange(item.id)}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200',
                'group relative',
                collapsed ? 'justify-center' : '',
                isActive
                  ? 'sidebar-item-active text-indigo-400'
                  : 'text-white/50 hover:text-white/80 hover:bg-white/5'
              )}
              style={isActive ? { borderLeft: '2px solid #6366F1', background: 'rgba(99,102,241,0.12)' } : {}}
              title={collapsed ? item.label : undefined}
            >
              <Icon
                size={18}
                className={cn(
                  'flex-shrink-0 transition-colors',
                  isActive ? 'text-indigo-400' : 'text-white/40 group-hover:text-white/70'
                )}
              />
              {!collapsed && (
                <span className={cn(
                  'font-medium text-sm',
                  isActive ? 'text-indigo-300' : ''
                )}>
                  {item.label}
                </span>
              )}
              {isActive && !collapsed && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-400" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom User */}
      <div className={cn(
        'border-t border-white/5 p-3',
        collapsed ? 'flex justify-center' : ''
      )}>
        <div className={cn(
          'flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors',
          collapsed && 'justify-center'
        )}>
          <div className="w-7 h-7 rounded-full bg-indigo-500/30 border border-indigo-500/50 flex items-center justify-center flex-shrink-0">
            <span className="text-indigo-300 text-xs font-medium">A</span>
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-xs font-medium text-white/80 truncate">Admin User</p>
              <p className="text-[10px] text-white/40 truncate">admin@hrdpro.id</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
