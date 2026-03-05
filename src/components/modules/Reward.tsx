import React, { useState, useEffect } from 'react';
import { Trophy, Star, Gift, Plus, X, ChevronDown, Medal } from 'lucide-react';
import { mockRewards, formatCurrency } from '@/data/mockData';
import { RewardRecord } from '@/types';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const rewardTypeConfig: Record<string, { color: string; icon: string }> = {
  'Bonus Kinerja': { color: 'text-amber-400 bg-amber-500/10 border-amber-500/20', icon: '💰' },
  'Employee of the Month': { color: 'text-purple-400 bg-purple-500/10 border-purple-500/20', icon: '🏆' },
  'Voucher Belanja': { color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20', icon: '🎁' },
  'Penghargaan Dedikasi': { color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20', icon: '⭐' },
  'Bonus Proyek': { color: 'text-sky-400 bg-sky-500/10 border-sky-500/20', icon: '🚀' },
};

// Confetti component
const Confetti: React.FC<{ active: boolean }> = ({ active }) => {
  if (!active) return null;
  const colors = ['#6366F1', '#10B981', '#F59E0B', '#F43F5E', '#8B5CF6', '#06B6D4'];
  return (
    <>
      {Array.from({ length: 40 }).map((_, i) => (
        <div
          key={i}
          className="confetti-piece"
          style={{
            left: `${Math.random() * 100}vw`,
            top: '-10px',
            backgroundColor: colors[Math.floor(Math.random() * colors.length)],
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${2 + Math.random() * 2}s`,
            width: `${4 + Math.random() * 6}px`,
            height: `${4 + Math.random() * 6}px`,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
          }}
        />
      ))}
    </>
  );
};

const GiveRewardModal: React.FC<{ onClose: () => void; onSuccess: (reward: RewardRecord) => void }> = ({ onClose, onSuccess }) => {
  const [employee, setEmployee] = useState('');
  const [rewardType, setRewardType] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!employee || !rewardType || !description) {
      toast.error('Lengkapi semua field');
      return;
    }
    const newReward: RewardRecord = {
      id: Date.now().toString(),
      employeeId: '1',
      employeeName: employee,
      department: 'Engineering',
      rewardType,
      amount: amount ? parseInt(amount) : undefined,
      description,
      givenBy: 'Admin',
      date: new Date().toISOString().split('T')[0],
      points: 500,
    };
    onSuccess(newReward);
  };

  const rewardTypes = Object.keys(rewardTypeConfig);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md rounded-2xl border border-white/10 overflow-hidden animate-fade-slide-up" style={{ background: '#1C2128' }}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
          <div className="flex items-center gap-2">
            <Trophy size={16} className="text-amber-400" />
            <h2 className="text-base font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>Berikan Reward</h2>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 text-white/50"><X size={16} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="text-xs text-white/50 mb-1.5 block">Karyawan*</label>
            <div className="relative">
              <select value={employee} onChange={(e) => setEmployee(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/80 focus:outline-none focus:border-indigo-500/50 appearance-none">
                <option value="">Pilih karyawan</option>
                {['Budi Santoso', 'Siti Rahayu', 'Ahmad Fauzi', 'Dewi Kartika', 'Reza Pratama'].map(n => (
                  <option key={n}>{n}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none" />
            </div>
          </div>
          <div>
            <label className="text-xs text-white/50 mb-1.5 block">Jenis Reward*</label>
            <div className="grid grid-cols-2 gap-2">
              {rewardTypes.map(type => {
                const cfg = rewardTypeConfig[type];
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setRewardType(type)}
                    className={cn(
                      'flex items-center gap-2 p-3 rounded-xl border text-left transition-all',
                      rewardType === type ? cfg.color : 'bg-white/3 border-white/8 text-white/50 hover:border-white/15'
                    )}
                  >
                    <span>{cfg.icon}</span>
                    <span className="text-xs font-medium">{type}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div>
            <label className="text-xs text-white/50 mb-1.5 block">Jumlah / Nominal (opsional)</label>
            <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Rp 0" className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/80 placeholder-white/20 focus:outline-none focus:border-indigo-500/50" />
          </div>
          <div>
            <label className="text-xs text-white/50 mb-1.5 block">Keterangan*</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Alasan pemberian reward..." rows={3} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white/80 placeholder-white/20 focus:outline-none focus:border-indigo-500/50 resize-none" />
          </div>
          <div className="flex gap-2 pt-1">
            <button type="submit" className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium transition-all active:scale-95">
              <Gift size={14} />
              Berikan Reward
            </button>
            <button type="button" onClick={onClose} className="px-4 py-2.5 rounded-xl bg-white/5 text-white/60 text-sm transition-all">Batal</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Compute leaderboard
const getLeaderboard = (rewards: RewardRecord[]) => {
  const pointsMap: Record<string, { name: string; points: number; department: string; rewards: number }> = {};
  rewards.forEach(r => {
    if (!pointsMap[r.employeeName]) {
      pointsMap[r.employeeName] = { name: r.employeeName, points: 0, department: r.department, rewards: 0 };
    }
    pointsMap[r.employeeName].points += r.points;
    pointsMap[r.employeeName].rewards += 1;
  });
  return Object.values(pointsMap).sort((a, b) => b.points - a.points).slice(0, 3);
};

export const Reward: React.FC = () => {
  const [rewards, setRewards] = useState<RewardRecord[]>(mockRewards);
  const [showModal, setShowModal] = useState(false);
  const [confetti, setConfetti] = useState(false);

  const leaderboard = getLeaderboard(rewards);

  const medalConfig = [
    { icon: '🥇', color: 'text-amber-400', bg: 'border-amber-500/30 bg-amber-500/5' },
    { icon: '🥈', color: 'text-slate-400', bg: 'border-slate-500/30 bg-slate-500/5' },
    { icon: '🥉', color: 'text-amber-600', bg: 'border-amber-700/30 bg-amber-700/5' },
  ];

  const handleRewardSuccess = (newReward: RewardRecord) => {
    setRewards(prev => [newReward, ...prev]);
    setShowModal(false);
    setConfetti(true);
    toast.success(`🎉 Reward berhasil diberikan kepada ${newReward.employeeName}!`);
    setTimeout(() => setConfetti(false), 4000);
  };

  return (
    <div className="p-6 space-y-6">
      <Confetti active={confetti} />

      <div className="flex items-start justify-between animate-fade-slide-up">
        <div>
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>Reward</h1>
          <p className="text-white/40 text-sm mt-1">Apresiasi dan penghargaan karyawan</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium transition-all active:scale-95"
        >
          <Plus size={15} />
          Beri Reward
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Leaderboard */}
        <div className="lg:col-span-1">
          <div className="glass-card rounded-2xl p-5 animate-fade-slide-up stagger-1">
            <div className="flex items-center gap-2 mb-5">
              <Trophy size={16} className="text-amber-400" />
              <h3 className="text-sm font-semibold text-white/80" style={{ fontFamily: 'Syne, sans-serif' }}>Top Performers</h3>
            </div>
            <div className="space-y-3">
              {leaderboard.map((entry, i) => {
                const config = medalConfig[i];
                return (
                  <div key={entry.name} className={cn(
                    'flex items-center gap-3 p-3 rounded-xl border transition-all',
                    i === 0 ? config.bg : 'border-white/5 bg-white/2'
                  )}>
                    <span className="text-2xl flex-shrink-0">{config.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white/90 truncate">{entry.name}</p>
                      <p className="text-xs text-white/40">{entry.department}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className={cn('text-xs font-bold mono', config.color)}>{entry.points} pts</span>
                        <span className="text-xs text-white/30">{entry.rewards} reward</span>
                      </div>
                    </div>
                    <Medal size={16} className={config.color} />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Stats */}
          <div className="glass-card rounded-2xl p-5 mt-4 animate-fade-slide-up stagger-2">
            <h3 className="text-sm font-semibold text-white/80 mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>Statistik Reward</h3>
            <div className="space-y-3">
              {[
                { label: 'Total Reward Diberikan', value: rewards.length },
                { label: 'Karyawan Diapresiasi', value: new Set(rewards.map(r => r.employeeName)).size },
                { label: 'Total Nilai Bonus', value: formatCurrency(rewards.reduce((s, r) => s + (r.amount || 0), 0)) },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                  <span className="text-xs text-white/40">{label}</span>
                  <span className="text-sm font-semibold text-white/80 mono">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reward History */}
        <div className="lg:col-span-2 animate-fade-slide-up stagger-2">
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="flex items-center gap-2 px-5 py-4 border-b border-white/5">
              <Star size={15} className="text-amber-400" />
              <h3 className="text-sm font-semibold text-white/80" style={{ fontFamily: 'Syne, sans-serif' }}>Riwayat Reward</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5" style={{ background: 'rgba(255,255,255,0.02)' }}>
                    <th className="text-left px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Karyawan</th>
                    <th className="text-left px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Jenis</th>
                    <th className="text-left px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Keterangan</th>
                    <th className="text-right px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Nilai</th>
                    <th className="text-left px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Diberikan</th>
                    <th className="text-left px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Tanggal</th>
                  </tr>
                </thead>
                <tbody>
                  {rewards.map((reward, i) => {
                    const cfg = rewardTypeConfig[reward.rewardType] || { color: 'text-white/50 bg-white/5 border-white/10', icon: '🎯' };
                    return (
                      <tr key={reward.id} className={cn('border-b border-white/5 hover:bg-white/3 transition-colors', i % 2 === 1 && 'bg-white/1')}>
                        <td className="px-5 py-3.5">
                          <p className="text-sm font-medium text-white/80">{reward.employeeName}</p>
                          <p className="text-xs text-white/40">{reward.department}</p>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className={cn('inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border', cfg.color)}>
                            <span>{cfg.icon}</span>
                            <span className="hidden sm:inline">{reward.rewardType}</span>
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <p className="text-xs text-white/60 max-w-40 truncate">{reward.description}</p>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <span className="text-sm mono text-amber-400">
                            {reward.amount ? formatCurrency(reward.amount) : '—'}
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="text-sm text-white/50">{reward.givenBy}</span>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="text-sm text-white/40">{reward.date}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <GiveRewardModal
          onClose={() => setShowModal(false)}
          onSuccess={handleRewardSuccess}
        />
      )}
    </div>
  );
};
