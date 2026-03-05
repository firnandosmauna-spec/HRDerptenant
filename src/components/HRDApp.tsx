import React, { useState } from 'react';
import { Toaster } from 'sonner';
import { Module, Notification } from '@/types';
import { Sidebar } from './layout/Sidebar';
import { Header } from './layout/Header';
import { Dashboard } from './modules/Dashboard';
import { PortalKaryawan } from './modules/PortalKaryawan';
import { Absensi } from './modules/Absensi';
import { Karyawan } from './modules/Karyawan';
import { Payroll } from './modules/Payroll';
import { Kasbon } from './modules/Kasbon';
import { Reward } from './modules/Reward';
import { Pengaturan } from './modules/Pengaturan';
import { mockNotifications } from '@/data/mockData';

export const HRDApp: React.FC = () => {
  const [activeModule, setActiveModule] = useState<Module>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);

  const handleMarkNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const renderModule = () => {
    switch (activeModule) {
      case 'dashboard': return <Dashboard onNavigate={setActiveModule} />;
      case 'portal': return <PortalKaryawan />;
      case 'absensi': return <Absensi />;
      case 'karyawan': return <Karyawan />;
      case 'payroll': return <Payroll />;
      case 'kasbon': return <Kasbon />;
      case 'reward': return <Reward />;
      case 'pengaturan': return <Pengaturan />;
      default: return <Dashboard onNavigate={setActiveModule} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#0D1117' }}>
      {/* Noise grain overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          opacity: 0.025,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px',
        }}
      />

      {/* Sidebar */}
      <Sidebar
        activeModule={activeModule}
        onModuleChange={setActiveModule}
        collapsed={sidebarCollapsed}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        {/* Header */}
        <Header
          onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
          notifications={notifications}
          onMarkNotificationRead={handleMarkNotificationRead}
          activeModule={activeModule}
        />

        {/* Module Content */}
        <main className="flex-1 overflow-y-auto scrollbar-thin" key={activeModule}>
          {renderModule()}
        </main>
      </div>

      {/* Toast Notifications */}
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#1C2128',
            border: '1px solid rgba(255,255,255,0.1)',
            color: '#E6EDF3',
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '13px',
          },
        }}
      />
    </div>
  );
};
