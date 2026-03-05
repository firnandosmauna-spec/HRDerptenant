import React, { useState } from 'react';
import { Search, Plus, Filter, X, ChevronRight, Mail, Phone, Calendar, Briefcase, Building, Users } from 'lucide-react';
import { mockEmployees } from '@/data/mockData';
import { Employee } from '@/types';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const StatusBadge: React.FC<{ status: Employee['status'] }> = ({ status }) => (
  <span className={cn(
    'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border',
    status === 'active'
      ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300'
      : 'bg-rose-500/10 border-rose-500/20 text-rose-300'
  )}>
    <span className={cn('w-1 h-1 rounded-full', status === 'active' ? 'bg-emerald-400' : 'bg-rose-400')} />
    {status === 'active' ? 'Aktif' : 'Nonaktif'}
  </span>
);

const EmployeeDrawer: React.FC<{ employee: Employee; onClose: () => void }> = ({ employee, onClose }) => {
  const [activeTab, setActiveTab] = useState<'personal' | 'employment' | 'documents' | 'performance'>('personal');
  const tabs = [
    { id: 'personal', label: 'Data Pribadi' },
    { id: 'employment', label: 'Pekerjaan' },
    { id: 'documents', label: 'Dokumen' },
    { id: 'performance', label: 'Performa' },
  ] as const;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="flex-1 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="w-full max-w-md flex flex-col animate-fade-slide-up" style={{ background: '#1C2128' }}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
          <h2 className="text-base font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>Profil Karyawan</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 text-white/50 transition-colors">
            <X size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-thin">
          {/* Profile Header */}
          <div className="p-5 border-b border-white/5">
            <div className="flex items-center gap-4">
              {employee.avatar ? (
                <img src={employee.avatar} alt={employee.name} className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-500/30" />
              ) : (
                <div className="w-16 h-16 rounded-2xl bg-indigo-500/20 border-2 border-indigo-500/30 flex items-center justify-center">
                  <span className="text-xl font-bold text-indigo-400">{employee.name[0]}</span>
                </div>
              )}
              <div>
                <h3 className="text-base font-bold text-white">{employee.name}</h3>
                <p className="text-sm text-indigo-400">{employee.position}</p>
                <p className="text-xs text-white/40">{employee.department}</p>
                <div className="mt-1.5"><StatusBadge status={employee.status} /></div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-white/5">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex-1 py-3 text-xs font-medium transition-colors',
                  activeTab === tab.id ? 'text-indigo-400 border-b-2 border-indigo-500' : 'text-white/40 hover:text-white/70'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="p-5 space-y-4">
            {activeTab === 'personal' && (
              <>
                {[
                  { label: 'NIK', value: employee.nik, icon: Users },
                  { label: 'Email', value: employee.email, icon: Mail },
                  { label: 'Telepon', value: employee.phone, icon: Phone },
                  { label: 'Tanggal Lahir', value: employee.birthDate, icon: Calendar },
                  { label: 'Alamat', value: employee.address, icon: Building },
                ].map(({ label, value, icon: Icon }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon size={14} className="text-white/40" />
                    </div>
                    <div>
                      <p className="text-xs text-white/40">{label}</p>
                      <p className="text-sm text-white/80 mt-0.5">{value}</p>
                    </div>
                  </div>
                ))}
              </>
            )}
            {activeTab === 'employment' && (
              <>
                {[
                  { label: 'Posisi', value: employee.position },
                  { label: 'Departemen', value: employee.department },
                  { label: 'Tanggal Bergabung', value: employee.joinDate },
                  { label: 'Status', value: employee.status === 'active' ? 'Aktif' : 'Nonaktif' },
                  { label: 'Gaji Pokok', value: new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(employee.salary) },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between py-2.5 border-b border-white/5">
                    <span className="text-xs text-white/40">{label}</span>
                    <span className="text-sm text-white/80 font-medium">{value}</span>
                  </div>
                ))}
              </>
            )}
            {activeTab === 'documents' && (
              <div className="space-y-3">
                {['KTP', 'NPWP', 'Ijazah Terakhir', 'Kontrak Kerja', 'BPJS Kesehatan'].map(doc => (
                  <div key={doc} className="flex items-center justify-between p-3 rounded-xl bg-white/3 border border-white/5">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                        <Briefcase size={12} className="text-indigo-400" />
                      </div>
                      <span className="text-sm text-white/70">{doc}</span>
                    </div>
                    <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">Tersedia</span>
                  </div>
                ))}
              </div>
            )}
            {activeTab === 'performance' && (
              <div className="space-y-4">
                {[
                  { label: 'Kehadiran', score: 95 },
                  { label: 'Produktivitas', score: 87 },
                  { label: 'Kerjasama Tim', score: 92 },
                  { label: 'Inisiatif', score: 78 },
                ].map(({ label, score }) => (
                  <div key={label}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-white/60">{label}</span>
                      <span className="text-sm font-bold text-indigo-400 mono">{score}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/5">
                      <div className="h-full rounded-full bg-indigo-500 transition-all" style={{ width: `${score}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="px-5 py-4 border-t border-white/5 flex gap-2">
          <button
            onClick={() => { toast.success('Mode edit karyawan dibuka'); onClose(); }}
            className="flex-1 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium transition-all"
          >
            Edit Data
          </button>
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 text-sm transition-all">
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

const AddEmployeeModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [step, setStep] = useState(1);
  const steps = ['Data Pribadi', 'Data Pekerjaan', 'Dokumen', 'Konfirmasi'];

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
    else {
      toast.success('Karyawan berhasil ditambahkan!');
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg rounded-2xl border border-white/10 overflow-hidden animate-fade-slide-up" style={{ background: '#1C2128' }}>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
          <h2 className="text-base font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>Tambah Karyawan Baru</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 text-white/50 transition-colors"><X size={16} /></button>
        </div>

        {/* Step Indicator */}
        <div className="flex px-5 py-3 gap-2">
          {steps.map((s, i) => (
            <div key={s} className="flex-1 flex items-center gap-1">
              <div className={cn(
                'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0',
                i + 1 < step ? 'bg-emerald-500 text-white' :
                i + 1 === step ? 'bg-indigo-500 text-white' :
                'bg-white/10 text-white/30'
              )}>
                {i + 1 < step ? '✓' : i + 1}
              </div>
              <span className={cn('text-xs hidden sm:block', i + 1 === step ? 'text-indigo-400' : 'text-white/30')}>{s}</span>
              {i < steps.length - 1 && <div className={cn('flex-1 h-px mx-1', i + 1 < step ? 'bg-emerald-500/50' : 'bg-white/10')} />}
            </div>
          ))}
        </div>

        {/* Form Content */}
        <div className="p-5 space-y-4">
          {step === 1 && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Nama Lengkap*</label>
                  <input type="text" placeholder="Nama lengkap" className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/80 placeholder-white/20 focus:outline-none focus:border-indigo-500/50" />
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">NIK*</label>
                  <input type="text" placeholder="16 digit NIK" className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/80 placeholder-white/20 focus:outline-none focus:border-indigo-500/50" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Email*</label>
                  <input type="email" placeholder="email@domain.com" className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/80 placeholder-white/20 focus:outline-none focus:border-indigo-500/50" />
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Telepon*</label>
                  <input type="tel" placeholder="08xxx" className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/80 placeholder-white/20 focus:outline-none focus:border-indigo-500/50" />
                </div>
              </div>
              <div>
                <label className="text-xs text-white/50 mb-1.5 block">Tanggal Lahir*</label>
                <input type="date" className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/80 focus:outline-none focus:border-indigo-500/50 [color-scheme:dark]" />
              </div>
              <div>
                <label className="text-xs text-white/50 mb-1.5 block">Alamat</label>
                <textarea rows={2} placeholder="Alamat lengkap..." className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/80 placeholder-white/20 focus:outline-none focus:border-indigo-500/50 resize-none" />
              </div>
            </>
          )}
          {step === 2 && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Posisi*</label>
                  <input type="text" placeholder="Nama posisi" className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/80 placeholder-white/20 focus:outline-none focus:border-indigo-500/50" />
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Departemen*</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/80 focus:outline-none focus:border-indigo-500/50">
                    <option>Engineering</option>
                    <option>Human Resources</option>
                    <option>Finance</option>
                    <option>Design</option>
                    <option>Marketing</option>
                    <option>Product</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Tanggal Bergabung*</label>
                  <input type="date" className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/80 focus:outline-none focus:border-indigo-500/50 [color-scheme:dark]" />
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Gaji Pokok*</label>
                  <input type="number" placeholder="0" className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/80 placeholder-white/20 focus:outline-none focus:border-indigo-500/50" />
                </div>
              </div>
            </>
          )}
          {step === 3 && (
            <div className="space-y-3">
              <p className="text-sm text-white/50">Upload dokumen karyawan:</p>
              {['KTP', 'NPWP', 'Ijazah Terakhir', 'Kontrak Kerja'].map(doc => (
                <div key={doc} className="flex items-center justify-between p-3 rounded-xl border border-white/5 bg-white/2">
                  <span className="text-sm text-white/70">{doc}</span>
                  <button className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">Upload</button>
                </div>
              ))}
            </div>
          )}
          {step === 4 && (
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
                <p className="text-sm font-medium text-emerald-300 mb-2">Konfirmasi Data</p>
                <p className="text-xs text-white/50">Periksa kembali data sebelum menyimpan. Semua informasi yang diisi akan digunakan sebagai data resmi karyawan.</p>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between py-1.5 border-b border-white/5">
                  <span className="text-white/40">Status</span>
                  <span className="text-emerald-400">Siap disimpan</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-white/5">
                  <span className="text-white/40">Dokumen</span>
                  <span className="text-white/70">4 dokumen diupload</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-white/5 flex gap-2">
          {step > 1 && (
            <button onClick={() => setStep(step - 1)} className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 text-sm transition-all">
              Kembali
            </button>
          )}
          <button onClick={handleNext} className="flex-1 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium transition-all active:scale-95">
            {step === 4 ? 'Simpan Karyawan' : 'Lanjut'}
          </button>
        </div>
      </div>
    </div>
  );
};

export const Karyawan: React.FC = () => {
  const [search, setSearch] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [deptFilter, setDeptFilter] = useState('all');

  const departments = ['all', ...Array.from(new Set(mockEmployees.map(e => e.department)))];

  const filtered = mockEmployees.filter(e => {
    const matchSearch = e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.position.toLowerCase().includes(search.toLowerCase());
    const matchDept = deptFilter === 'all' || e.department === deptFilter;
    return matchSearch && matchDept;
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-start justify-between animate-fade-slide-up">
        <div>
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>Karyawan</h1>
          <p className="text-white/40 text-sm mt-1">{mockEmployees.filter(e => e.status === 'active').length} karyawan aktif dari {mockEmployees.length} total</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium transition-all active:scale-95"
        >
          <Plus size={15} />
          Tambah Karyawan
        </button>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap items-center gap-3 animate-fade-slide-up stagger-1">
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type="text"
            placeholder="Cari nama, posisi..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white/70 placeholder-white/25 focus:outline-none focus:border-indigo-500/50"
          />
        </div>
        <Filter size={14} className="text-white/30" />
        <div className="flex flex-wrap gap-2">
          {departments.map(d => (
            <button
              key={d}
              onClick={() => setDeptFilter(d)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                deptFilter === d
                  ? 'bg-indigo-500/20 border border-indigo-500/30 text-indigo-300'
                  : 'bg-white/5 border border-white/8 text-white/40 hover:text-white/70 hover:bg-white/10'
              )}
            >
              {d === 'all' ? 'Semua' : d}
            </button>
          ))}
        </div>
      </div>

      {/* Employee Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 animate-fade-slide-up stagger-2">
        {filtered.map((employee) => (
          <div
            key={employee.id}
            onClick={() => setSelectedEmployee(employee)}
            className="glass-card glass-card-hover rounded-2xl p-4 cursor-pointer group"
          >
            <div className="flex items-center gap-3 mb-3">
              {employee.avatar ? (
                <img src={employee.avatar} alt={employee.name} className="w-11 h-11 rounded-xl object-cover border border-white/10" />
              ) : (
                <div className="w-11 h-11 rounded-xl bg-indigo-500/20 border border-indigo-500/20 flex items-center justify-center">
                  <span className="text-base font-bold text-indigo-400">{employee.name[0]}</span>
                </div>
              )}
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white/90 truncate">{employee.name}</p>
                <p className="text-xs text-indigo-400 truncate">{employee.position}</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-white/40 bg-white/5 px-2 py-0.5 rounded-full">{employee.department}</span>
              <StatusBadge status={employee.status} />
            </div>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
              <span className="text-xs text-white/30">Bergabung {new Date(employee.joinDate).getFullYear()}</span>
              <ChevronRight size={13} className="text-white/20 group-hover:text-indigo-400 transition-colors" />
            </div>
          </div>
        ))}
      </div>

      {selectedEmployee && (
        <EmployeeDrawer employee={selectedEmployee} onClose={() => setSelectedEmployee(null)} />
      )}
      {showAddModal && (
        <AddEmployeeModal onClose={() => setShowAddModal(false)} />
      )}
    </div>
  );
};
