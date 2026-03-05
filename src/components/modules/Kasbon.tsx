import React, { useState } from 'react';
import { CreditCard, Check, X, ChevronDown, Plus, Send } from 'lucide-react';
import { mockKasbon, formatCurrency } from '@/data/mockData';
import { KasbonRecord } from '@/types';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const StatusBadge: React.FC<{ status: KasbonRecord['status'] }> = ({ status }) => {
  const config = {
    pending: { label: 'Pending', color: 'bg-amber-500/10 border-amber-500/20 text-amber-300' },
    approved: { label: 'Disetujui', color: 'bg-indigo-500/10 border-indigo-500/20 text-indigo-300' },
    rejected: { label: 'Ditolak', color: 'bg-rose-500/10 border-rose-500/20 text-rose-300' },
    lunas: { label: 'Lunas', color: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' },
  };
  const c = config[status];
  return <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${c.color}`}>{c.label}</span>;
};

const ApprovalDialog: React.FC<{
  record: KasbonRecord;
  type: 'approve' | 'reject';
  onConfirm: (note: string) => void;
  onCancel: () => void;
}> = ({ record, type, onConfirm, onCancel }) => {
  const [note, setNote] = useState('');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative w-full max-w-sm rounded-2xl border border-white/10 overflow-hidden animate-fade-slide-up" style={{ background: '#1C2128' }}>
        <div className="p-5">
          <div className={cn(
            'w-12 h-12 rounded-xl flex items-center justify-center mb-4',
            type === 'approve' ? 'bg-emerald-500/10' : 'bg-rose-500/10'
          )}>
            {type === 'approve'
              ? <Check size={20} className="text-emerald-400" />
              : <X size={20} className="text-rose-400" />
            }
          </div>
          <h3 className="text-base font-bold text-white mb-1" style={{ fontFamily: 'Syne, sans-serif' }}>
            {type === 'approve' ? 'Setujui Kasbon' : 'Tolak Kasbon'}
          </h3>
          <p className="text-sm text-white/50 mb-4">
            {record.employeeName} — {formatCurrency(record.amount)}
          </p>
          <div className="mb-4">
            <label className="text-xs text-white/50 mb-1.5 block">
              Catatan {type === 'reject' ? '(wajib)' : '(opsional)'}
            </label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={type === 'approve' ? 'Catatan persetujuan...' : 'Alasan penolakan...'}
              rows={3}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/80 placeholder-white/20 focus:outline-none focus:border-indigo-500/50 resize-none"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => onConfirm(note)}
              className={cn(
                'flex-1 py-2.5 rounded-xl text-white text-sm font-medium transition-all active:scale-95',
                type === 'approve' ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-rose-500 hover:bg-rose-600'
              )}
            >
              {type === 'approve' ? 'Setujui' : 'Tolak'}
            </button>
            <button onClick={onCancel} className="px-4 py-2.5 rounded-xl bg-white/5 text-white/60 text-sm transition-all">
              Batal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const KasbonForm: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [amount, setAmount] = useState('');
  const [reason, setReason] = useState('');
  const [installments, setInstallments] = useState('3');
  const [employee, setEmployee] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!employee || !amount || !reason) {
      toast.error('Lengkapi semua field');
      return;
    }
    toast.success('Pengajuan kasbon berhasil dikirim!');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md rounded-2xl border border-white/10 overflow-hidden animate-fade-slide-up" style={{ background: '#1C2128' }}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
          <h2 className="text-base font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>Ajukan Kasbon</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 text-white/50"><X size={16} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="text-xs text-white/50 mb-1.5 block">Karyawan*</label>
            <div className="relative">
              <select value={employee} onChange={(e) => setEmployee(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/80 focus:outline-none focus:border-indigo-500/50 appearance-none">
                <option value="">Pilih karyawan</option>
                <option>Budi Santoso</option>
                <option>Siti Rahayu</option>
                <option>Ahmad Fauzi</option>
                <option>Dewi Kartika</option>
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-white/50 mb-1.5 block">Jumlah (IDR)*</label>
              <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0" className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/80 placeholder-white/20 focus:outline-none focus:border-indigo-500/50" />
            </div>
            <div>
              <label className="text-xs text-white/50 mb-1.5 block">Cicilan (bulan)*</label>
              <div className="relative">
                <select value={installments} onChange={(e) => setInstallments(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/80 focus:outline-none focus:border-indigo-500/50 appearance-none">
                  {[1,2,3,6,12].map(n => <option key={n} value={n}>{n} bulan</option>)}
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none" />
              </div>
            </div>
          </div>
          {amount && installments && (
            <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/20">
              <p className="text-xs text-amber-300">Cicilan per bulan: <strong className="mono">{formatCurrency(Math.round(parseInt(amount || '0') / parseInt(installments)))}</strong></p>
            </div>
          )}
          <div>
            <label className="text-xs text-white/50 mb-1.5 block">Alasan Pengajuan*</label>
            <textarea value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Jelaskan keperluan kasbon..." rows={3} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/80 placeholder-white/20 focus:outline-none focus:border-indigo-500/50 resize-none" />
          </div>
          <div className="flex gap-2 pt-1">
            <button type="submit" className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium transition-all active:scale-95">
              <Send size={14} />
              Kirim Pengajuan
            </button>
            <button type="button" onClick={onClose} className="px-4 py-2.5 rounded-xl bg-white/5 text-white/60 text-sm transition-all">Batal</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const Kasbon: React.FC = () => {
  const [kasbonData, setKasbonData] = useState<KasbonRecord[]>(mockKasbon);
  const [actionDialog, setActionDialog] = useState<{ record: KasbonRecord; type: 'approve' | 'reject' } | null>(null);
  const [showForm, setShowForm] = useState(false);

  const totalKasbon = kasbonData.filter(k => k.status === 'approved').reduce((sum, k) => sum + k.amount, 0);
  const totalOutstanding = kasbonData.filter(k => k.status === 'approved').reduce((sum, k) => sum + (k.amount - k.paidAmount), 0);

  const handleApproval = (note: string) => {
    if (!actionDialog) return;
    const { record, type } = actionDialog;
    setKasbonData(prev => prev.map(k =>
      k.id === record.id
        ? { ...k, status: type === 'approve' ? 'approved' as const : 'rejected' as const, note }
        : k
    ));
    toast.success(type === 'approve' ? `Kasbon ${record.employeeName} disetujui!` : `Kasbon ${record.employeeName} ditolak.`);
    setActionDialog(null);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-start justify-between animate-fade-slide-up">
        <div>
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>Kasbon</h1>
          <p className="text-white/40 text-sm mt-1">Manajemen pinjaman dan cicilan karyawan</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium transition-all active:scale-95"
        >
          <Plus size={15} />
          Ajukan Kasbon
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-slide-up stagger-1">
        <div className="glass-card rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <CreditCard size={15} className="text-amber-400" />
            <span className="text-xs text-white/40">Total Kasbon Aktif</span>
          </div>
          <p className="text-xl font-bold text-amber-400 mono">{formatCurrency(totalKasbon)}</p>
        </div>
        <div className="glass-card rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <CreditCard size={15} className="text-rose-400" />
            <span className="text-xs text-white/40">Saldo Outstanding</span>
          </div>
          <p className="text-xl font-bold text-rose-400 mono">{formatCurrency(totalOutstanding)}</p>
        </div>
        <div className="glass-card rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <CreditCard size={15} className="text-indigo-400" />
            <span className="text-xs text-white/40">Pending Approval</span>
          </div>
          <p className="text-xl font-bold text-indigo-400 mono">{kasbonData.filter(k => k.status === 'pending').length}</p>
        </div>
      </div>

      {/* Table */}
      <div className="glass-card rounded-2xl overflow-hidden animate-fade-slide-up stagger-2">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5" style={{ background: 'rgba(255,255,255,0.02)' }}>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Karyawan</th>
                <th className="text-right px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Jumlah</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Tanggal</th>
                <th className="text-center px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Cicilan</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider min-w-32">Progres</th>
                <th className="text-center px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Status</th>
                <th className="text-center px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {kasbonData.map((record, i) => (
                <tr key={record.id} className={cn('border-b border-white/5 hover:bg-white/3 transition-colors', i % 2 === 1 && 'bg-white/1')}>
                  <td className="px-5 py-3.5">
                    <p className="text-sm font-medium text-white/80">{record.employeeName}</p>
                    <p className="text-xs text-white/40">{record.department}</p>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <span className="text-sm font-semibold mono text-white/80">{formatCurrency(record.amount)}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-sm text-white/50">{record.submittedDate}</span>
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    <span className="text-sm text-white/60 mono">{record.installments}x</span>
                  </td>
                  <td className="px-5 py-4">
                    {record.status === 'approved' || record.status === 'lunas' ? (
                      <div className="min-w-24">
                        <div className="flex justify-between mb-1">
                          <span className="text-[10px] text-white/30 mono">{formatCurrency(record.paidAmount)}</span>
                          <span className="text-[10px] text-white/30 mono">{formatCurrency(record.amount)}</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/5">
                          <div
                            className={cn('h-full rounded-full transition-all', record.status === 'lunas' ? 'bg-emerald-500' : 'bg-amber-500')}
                            style={{ width: `${Math.round((record.paidAmount / record.amount) * 100)}%` }}
                          />
                        </div>
                        <span className="text-[10px] text-white/25 mt-0.5 block">{Math.round((record.paidAmount / record.amount) * 100)}% terbayar</span>
                      </div>
                    ) : <span className="text-xs text-white/20">—</span>}
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    <StatusBadge status={record.status} />
                  </td>
                  <td className="px-5 py-3.5">
                    {record.status === 'pending' ? (
                      <div className="flex items-center gap-1.5 justify-center">
                        <button
                          onClick={() => setActionDialog({ record, type: 'approve' })}
                          className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs hover:bg-emerald-500/20 transition-all"
                        >
                          <Check size={11} />
                          Setujui
                        </button>
                        <button
                          onClick={() => setActionDialog({ record, type: 'reject' })}
                          className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs hover:bg-rose-500/20 transition-all"
                        >
                          <X size={11} />
                          Tolak
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs text-white/20 text-center block">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {actionDialog && (
        <ApprovalDialog
          record={actionDialog.record}
          type={actionDialog.type}
          onConfirm={handleApproval}
          onCancel={() => setActionDialog(null)}
        />
      )}
      {showForm && <KasbonForm onClose={() => setShowForm(false)} />}
    </div>
  );
};
