import React, { useState } from 'react';
import { Building, Shield, Calendar, DollarSign, Bell, Save, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

type SettingsTab = 'company' | 'roles' | 'leave' | 'payroll' | 'notifications';

const tabs: { id: SettingsTab; label: string; icon: React.ElementType }[] = [
  { id: 'company', label: 'Profil Perusahaan', icon: Building },
  { id: 'roles', label: 'Role & Izin', icon: Shield },
  { id: 'leave', label: 'Kebijakan Cuti', icon: Calendar },
  { id: 'payroll', label: 'Konfigurasi Payroll', icon: DollarSign },
  { id: 'notifications', label: 'Notifikasi', icon: Bell },
];

const rolePermissions = [
  { role: 'Admin', permissions: { dashboard: true, payroll: true, kasbon: true, reward: true, settings: true } },
  { role: 'HR Manager', permissions: { dashboard: true, payroll: true, kasbon: true, reward: true, settings: false } },
  { role: 'Finance', permissions: { dashboard: true, payroll: true, kasbon: true, reward: false, settings: false } },
  { role: 'Employee', permissions: { dashboard: false, payroll: false, kasbon: true, reward: false, settings: false } },
];

const ToggleSwitch: React.FC<{ checked: boolean; onChange: (v: boolean) => void }> = ({ checked, onChange }) => (
  <button
    type="button"
    onClick={() => onChange(!checked)}
    className={cn(
      'relative inline-flex h-5 w-9 rounded-full transition-colors duration-200',
      checked ? 'bg-indigo-500' : 'bg-white/15'
    )}
  >
    <span className={cn(
      'absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white transition-transform duration-200',
      checked ? 'translate-x-4' : 'translate-x-0'
    )} />
  </button>
);

export const Pengaturan: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SettingsTab>('company');
  const [companyName, setCompanyName] = useState('PT. Maju Bersama Indonesia');
  const [companyAddress, setCompanyAddress] = useState('Jl. Sudirman No. 1, Jakarta Pusat 10220');
  const [npwp, setNpwp] = useState('01.234.567.8-901.000');
  const [permissions, setPermissions] = useState(rolePermissions);
  const [annualLeave, setAnnualLeave] = useState('12');
  const [bpjsRate, setBpjsRate] = useState('1');
  const [pph21Rate, setPph21Rate] = useState('5');
  const [notifSettings, setNotifSettings] = useState({
    emailPayroll: true,
    emailKasbon: true,
    emailAbsensi: false,
    inAppPayroll: true,
    inAppKasbon: true,
    inAppAbsensi: true,
  });

  const togglePermission = (roleIndex: number, perm: string) => {
    setPermissions(prev => prev.map((r, i) =>
      i === roleIndex ? { ...r, permissions: { ...r.permissions, [perm]: !r.permissions[perm as keyof typeof r.permissions] } } : r
    ));
    toast.success('Izin berhasil diperbarui');
  };

  const handleSave = () => toast.success('Pengaturan berhasil disimpan!');

  return (
    <div className="p-6 space-y-6">
      <div className="animate-fade-slide-up">
        <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>Pengaturan</h1>
        <p className="text-white/40 text-sm mt-1">Konfigurasi sistem HRD Pro</p>
      </div>

      <div className="flex gap-6 animate-fade-slide-up stagger-1">
        {/* Sidebar */}
        <div className="w-52 flex-shrink-0 space-y-1">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all text-left',
                  activeTab === tab.id
                    ? 'bg-indigo-500/10 border border-indigo-500/20 text-indigo-300'
                    : 'text-white/50 hover:text-white/80 hover:bg-white/5'
                )}
              >
                <Icon size={15} className={activeTab === tab.id ? 'text-indigo-400' : 'text-white/30'} />
                <span className="font-medium">{tab.label}</span>
                {activeTab === tab.id && <ChevronRight size={13} className="ml-auto text-indigo-400/50" />}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="flex-1 glass-card rounded-2xl p-6">
          {activeTab === 'company' && (
            <div className="space-y-5">
              <h2 className="text-base font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>Profil Perusahaan</h2>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/3 border border-white/5">
                <div className="w-16 h-16 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center">
                  <span className="text-2xl font-bold text-indigo-400" style={{ fontFamily: 'Syne, sans-serif' }}>H</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white/80">Logo Perusahaan</p>
                  <p className="text-xs text-white/40 mt-0.5">PNG, JPG max 2MB</p>
                  <button className="mt-2 text-xs text-indigo-400 hover:text-indigo-300 transition-colors">Ganti Logo</button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Nama Perusahaan</label>
                  <input type="text" value={companyName} onChange={(e) => setCompanyName(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/80 focus:outline-none focus:border-indigo-500/50" />
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">NPWP</label>
                  <input type="text" value={npwp} onChange={(e) => setNpwp(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/80 focus:outline-none focus:border-indigo-500/50" />
                </div>
              </div>
              <div>
                <label className="text-xs text-white/50 mb-1.5 block">Alamat Perusahaan</label>
                <textarea value={companyAddress} onChange={(e) => setCompanyAddress(e.target.value)} rows={2} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/80 focus:outline-none focus:border-indigo-500/50 resize-none" />
              </div>
              <button onClick={handleSave} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium transition-all active:scale-95">
                <Save size={14} />
                Simpan Perubahan
              </button>
            </div>
          )}

          {activeTab === 'roles' && (
            <div className="space-y-5">
              <h2 className="text-base font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>Role & Manajemen Izin</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/5">
                      <th className="text-left py-3 text-xs font-semibold text-white/40 uppercase">Role</th>
                      {['Dashboard', 'Payroll', 'Kasbon', 'Reward', 'Settings'].map(p => (
                        <th key={p} className="text-center py-3 text-xs font-semibold text-white/40 uppercase px-3">{p}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {permissions.map((role, i) => (
                      <tr key={role.role} className="border-b border-white/5">
                        <td className="py-4">
                          <span className="text-sm font-medium text-white/80">{role.role}</span>
                        </td>
                        {Object.entries(role.permissions).map(([perm, value]) => (
                          <td key={perm} className="text-center py-4 px-3">
                            <div className="flex justify-center">
                              <ToggleSwitch
                                checked={value}
                                onChange={() => togglePermission(i, perm)}
                              />
                            </div>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'leave' && (
            <div className="space-y-5">
              <h2 className="text-base font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>Kebijakan Cuti</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Kuota Cuti Tahunan (hari)</label>
                  <input type="number" value={annualLeave} onChange={(e) => setAnnualLeave(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/80 focus:outline-none focus:border-indigo-500/50" />
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Carry-Over (bulan setelah tahun baru)</label>
                  <input type="number" defaultValue="3" className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/80 focus:outline-none focus:border-indigo-500/50" />
                </div>
              </div>
              <div>
                <p className="text-xs text-white/50 mb-3">Jenis Cuti yang Tersedia</p>
                <div className="space-y-2">
                  {['Cuti Tahunan', 'Cuti Sakit', 'Cuti Melahirkan', 'Cuti Darurat', 'Cuti Bersama'].map(type => (
                    <div key={type} className="flex items-center justify-between p-3 rounded-xl bg-white/3 border border-white/5">
                      <span className="text-sm text-white/70">{type}</span>
                      <ToggleSwitch checked={true} onChange={() => toast.success(`${type} diperbarui`)} />
                    </div>
                  ))}
                </div>
              </div>
              <button onClick={handleSave} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium transition-all active:scale-95">
                <Save size={14} />
                Simpan Kebijakan
              </button>
            </div>
          )}

          {activeTab === 'payroll' && (
            <div className="space-y-5">
              <h2 className="text-base font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>Konfigurasi Payroll</h2>
              <div className="p-4 rounded-xl bg-white/3 border border-white/5">
                <p className="text-sm font-semibold text-white/70 mb-3">Iuran BPJS</p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-white/40 mb-1.5 block">BPJS Kesehatan (%)</label>
                    <input type="number" defaultValue="1" className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white/80 focus:outline-none focus:border-indigo-500/50" />
                  </div>
                  <div>
                    <label className="text-xs text-white/40 mb-1.5 block">BPJS Ketenagakerjaan (%)</label>
                    <input type="number" defaultValue="2" className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white/80 focus:outline-none focus:border-indigo-500/50" />
                  </div>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-white/3 border border-white/5">
                <p className="text-sm font-semibold text-white/70 mb-3">PPh 21</p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-white/40 mb-1.5 block">Tarif PPh 21 (%)</label>
                    <input type="number" value={pph21Rate} onChange={(e) => setPph21Rate(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white/80 focus:outline-none focus:border-indigo-500/50" />
                  </div>
                  <div>
                    <label className="text-xs text-white/40 mb-1.5 block">PTKP (IDR/tahun)</label>
                    <input type="text" defaultValue="54,000,000" className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white/80 focus:outline-none focus:border-indigo-500/50" />
                  </div>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-white/3 border border-white/5">
                <p className="text-sm font-semibold text-white/70 mb-3">Template Tunjangan</p>
                {['Tunjangan Transportasi', 'Tunjangan Makan', 'Tunjangan Jabatan', 'Tunjangan Lembur'].map(t => (
                  <div key={t} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                    <span className="text-sm text-white/60">{t}</span>
                    <span className="text-xs text-emerald-400">Aktif</span>
                  </div>
                ))}
              </div>
              <button onClick={handleSave} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium transition-all active:scale-95">
                <Save size={14} />
                Simpan Konfigurasi
              </button>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-5">
              <h2 className="text-base font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>Pengaturan Notifikasi</h2>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-semibold text-white/60 mb-3">Email Notifikasi</p>
                  {[
                    { key: 'emailPayroll', label: 'Payroll selesai diproses' },
                    { key: 'emailKasbon', label: 'Pengajuan kasbon baru' },
                    { key: 'emailAbsensi', label: 'Laporan absensi harian' },
                  ].map(({ key, label }) => (
                    <div key={key} className="flex items-center justify-between py-3 border-b border-white/5">
                      <span className="text-sm text-white/70">{label}</span>
                      <ToggleSwitch
                        checked={notifSettings[key as keyof typeof notifSettings]}
                        onChange={(v) => {
                          setNotifSettings(prev => ({ ...prev, [key]: v }));
                          toast.success(`Notifikasi ${label} ${v ? 'diaktifkan' : 'dinonaktifkan'}`);
                        }}
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white/60 mb-3">In-App Notifikasi</p>
                  {[
                    { key: 'inAppPayroll', label: 'Payroll selesai diproses' },
                    { key: 'inAppKasbon', label: 'Pengajuan kasbon baru' },
                    { key: 'inAppAbsensi', label: 'Alert keterlambatan karyawan' },
                  ].map(({ key, label }) => (
                    <div key={key} className="flex items-center justify-between py-3 border-b border-white/5">
                      <span className="text-sm text-white/70">{label}</span>
                      <ToggleSwitch
                        checked={notifSettings[key as keyof typeof notifSettings]}
                        onChange={(v) => {
                          setNotifSettings(prev => ({ ...prev, [key]: v }));
                          toast.success(`Notifikasi ${label} ${v ? 'diaktifkan' : 'dinonaktifkan'}`);
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
              <button onClick={handleSave} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium transition-all active:scale-95">
                <Save size={14} />
                Simpan Preferensi
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
