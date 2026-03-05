import { Employee, AttendanceRecord, PayrollRecord, KasbonRecord, RewardRecord, Notification } from '@/types';

export const mockEmployees: Employee[] = [
  { id: '1', name: 'Budi Santoso', position: 'Senior Developer', department: 'Engineering', status: 'active', joinDate: '2021-03-15', email: 'budi@hrdpro.id', phone: '08123456789', salary: 12000000, nik: '3271234567890001', address: 'Jl. Sudirman No. 1, Jakarta', birthDate: '1990-05-12', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80' },
  { id: '2', name: 'Siti Rahayu', position: 'HR Manager', department: 'Human Resources', status: 'active', joinDate: '2019-07-01', email: 'siti@hrdpro.id', phone: '08234567890', salary: 15000000, nik: '3271234567890002', address: 'Jl. Thamrin No. 5, Jakarta', birthDate: '1988-11-20', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80' },
  { id: '3', name: 'Ahmad Fauzi', position: 'Finance Analyst', department: 'Finance', status: 'active', joinDate: '2020-01-10', email: 'ahmad@hrdpro.id', phone: '08345678901', salary: 10000000, nik: '3271234567890003', address: 'Jl. Gatot Subroto No. 10, Jakarta', birthDate: '1992-03-08', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80' },
  { id: '4', name: 'Dewi Kartika', position: 'UI/UX Designer', department: 'Design', status: 'active', joinDate: '2022-06-20', email: 'dewi@hrdpro.id', phone: '08456789012', salary: 9000000, nik: '3271234567890004', address: 'Jl. Kebon Sirih No. 3, Jakarta', birthDate: '1995-07-25', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80' },
  { id: '5', name: 'Reza Pratama', position: 'Backend Developer', department: 'Engineering', status: 'active', joinDate: '2021-09-05', email: 'reza@hrdpro.id', phone: '08567890123', salary: 11000000, nik: '3271234567890005', address: 'Jl. MH Thamrin No. 8, Jakarta', birthDate: '1993-12-15', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80' },
  { id: '6', name: 'Maya Sari', position: 'Marketing Manager', department: 'Marketing', status: 'active', joinDate: '2020-04-15', email: 'maya@hrdpro.id', phone: '08678901234', salary: 13000000, nik: '3271234567890006', address: 'Jl. Kuningan No. 12, Jakarta', birthDate: '1991-09-30', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80' },
  { id: '7', name: 'Hendra Wijaya', position: 'Product Manager', department: 'Product', status: 'active', joinDate: '2019-11-20', email: 'hendra@hrdpro.id', phone: '08789012345', salary: 16000000, nik: '3271234567890007', address: 'Jl. Senayan No. 7, Jakarta', birthDate: '1987-04-18', avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&q=80' },
  { id: '8', name: 'Indah Permata', position: 'QA Engineer', department: 'Engineering', status: 'active', joinDate: '2022-01-03', email: 'indah@hrdpro.id', phone: '08890123456', salary: 8500000, nik: '3271234567890008', address: 'Jl. Diponegoro No. 4, Jakarta', birthDate: '1996-02-14', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&q=80' },
  { id: '9', name: 'Dony Kusuma', position: 'DevOps Engineer', department: 'Engineering', status: 'inactive', joinDate: '2020-08-12', email: 'dony@hrdpro.id', phone: '08901234567', salary: 13500000, nik: '3271234567890009', address: 'Jl. Sudirman No. 15, Jakarta', birthDate: '1989-06-22', avatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=100&q=80' },
  { id: '10', name: 'Fitri Handayani', position: 'Accountant', department: 'Finance', status: 'active', joinDate: '2021-05-28', email: 'fitri@hrdpro.id', phone: '09012345678', salary: 9500000, nik: '3271234567890010', address: 'Jl. Rasuna Said No. 9, Jakarta', birthDate: '1994-08-05', avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&q=80' },
];

export const mockAttendance: AttendanceRecord[] = [
  { id: '1', employeeId: '1', employeeName: 'Budi Santoso', department: 'Engineering', clockIn: '08:02', clockOut: '17:15', status: 'hadir', location: 'Kantor Pusat', date: '2024-01-15' },
  { id: '2', employeeId: '2', employeeName: 'Siti Rahayu', department: 'Human Resources', clockIn: '08:45', clockOut: '17:30', status: 'terlambat', location: 'Kantor Pusat', date: '2024-01-15' },
  { id: '3', employeeId: '3', employeeName: 'Ahmad Fauzi', department: 'Finance', clockIn: '07:58', clockOut: '17:00', status: 'hadir', location: 'Kantor Pusat', date: '2024-01-15' },
  { id: '4', employeeId: '4', employeeName: 'Dewi Kartika', department: 'Design', clockIn: '-', clockOut: '-', status: 'izin', location: '-', date: '2024-01-15' },
  { id: '5', employeeId: '5', employeeName: 'Reza Pratama', department: 'Engineering', clockIn: '08:10', clockOut: '18:00', status: 'hadir', location: 'Remote', date: '2024-01-15' },
  { id: '6', employeeId: '6', employeeName: 'Maya Sari', department: 'Marketing', clockIn: '09:15', clockOut: '17:45', status: 'terlambat', location: 'Kantor Pusat', date: '2024-01-15' },
  { id: '7', employeeId: '7', employeeName: 'Hendra Wijaya', department: 'Product', clockIn: '-', clockOut: '-', status: 'alpha', location: '-', date: '2024-01-15' },
  { id: '8', employeeId: '8', employeeName: 'Indah Permata', department: 'Engineering', clockIn: '08:05', clockOut: '17:10', status: 'hadir', location: 'Kantor Pusat', date: '2024-01-15' },
  { id: '9', employeeId: '10', employeeName: 'Fitri Handayani', department: 'Finance', clockIn: '07:55', clockOut: '17:05', status: 'hadir', location: 'Kantor Pusat', date: '2024-01-15' },
];

export const mockPayroll: PayrollRecord[] = [
  { id: '1', employeeId: '1', employeeName: 'Budi Santoso', department: 'Engineering', gajiPokok: 12000000, tunjangan: 2000000, potongan: 500000, kasbon: 0, bpjs: 480000, totalBersih: 13020000, status: 'processed', period: '2024-01' },
  { id: '2', employeeId: '2', employeeName: 'Siti Rahayu', department: 'Human Resources', gajiPokok: 15000000, tunjangan: 2500000, potongan: 0, kasbon: 1000000, bpjs: 600000, totalBersih: 15900000, status: 'processed', period: '2024-01' },
  { id: '3', employeeId: '3', employeeName: 'Ahmad Fauzi', department: 'Finance', gajiPokok: 10000000, tunjangan: 1500000, potongan: 250000, kasbon: 500000, bpjs: 400000, totalBersih: 10350000, status: 'pending', period: '2024-01' },
  { id: '4', employeeId: '4', employeeName: 'Dewi Kartika', department: 'Design', gajiPokok: 9000000, tunjangan: 1200000, potongan: 0, kasbon: 0, bpjs: 360000, totalBersih: 9840000, status: 'pending', period: '2024-01' },
  { id: '5', employeeId: '5', employeeName: 'Reza Pratama', department: 'Engineering', gajiPokok: 11000000, tunjangan: 1800000, potongan: 300000, kasbon: 0, bpjs: 440000, totalBersih: 12060000, status: 'paid', period: '2024-01' },
  { id: '6', employeeId: '6', employeeName: 'Maya Sari', department: 'Marketing', gajiPokok: 13000000, tunjangan: 2200000, potongan: 0, kasbon: 2000000, bpjs: 520000, totalBersih: 12680000, status: 'pending', period: '2024-01' },
  { id: '7', employeeId: '7', employeeName: 'Hendra Wijaya', department: 'Product', gajiPokok: 16000000, tunjangan: 3000000, potongan: 500000, kasbon: 0, bpjs: 640000, totalBersih: 17860000, status: 'processed', period: '2024-01' },
];

export const mockKasbon: KasbonRecord[] = [
  { id: '1', employeeId: '2', employeeName: 'Siti Rahayu', department: 'Human Resources', amount: 5000000, reason: 'Biaya renovasi rumah', submittedDate: '2024-01-05', installments: 5, status: 'approved', paidAmount: 2000000 },
  { id: '2', employeeId: '6', employeeName: 'Maya Sari', department: 'Marketing', amount: 10000000, reason: 'Pembelian kendaraan', submittedDate: '2024-01-08', installments: 10, status: 'approved', paidAmount: 2000000 },
  { id: '3', employeeId: '3', employeeName: 'Ahmad Fauzi', department: 'Finance', amount: 3000000, reason: 'Biaya pendidikan anak', submittedDate: '2024-01-10', installments: 3, status: 'pending', paidAmount: 0 },
  { id: '4', employeeId: '8', employeeName: 'Indah Permata', department: 'Engineering', amount: 2000000, reason: 'Keperluan kesehatan', submittedDate: '2024-01-12', installments: 2, status: 'pending', paidAmount: 0 },
  { id: '5', employeeId: '5', employeeName: 'Reza Pratama', department: 'Engineering', amount: 4000000, reason: 'Biaya pernikahan', submittedDate: '2023-11-15', installments: 4, status: 'lunas', paidAmount: 4000000 },
  { id: '6', employeeId: '10', employeeName: 'Fitri Handayani', department: 'Finance', amount: 1500000, reason: 'Biaya darurat', submittedDate: '2024-01-03', installments: 3, status: 'rejected', paidAmount: 0, note: 'Limit kasbon telah tercapai' },
];

export const mockRewards: RewardRecord[] = [
  { id: '1', employeeId: '1', employeeName: 'Budi Santoso', department: 'Engineering', rewardType: 'Bonus Kinerja', amount: 3000000, description: 'Pencapaian target Q4 2023', givenBy: 'Direktur', date: '2024-01-10', points: 500 },
  { id: '2', employeeId: '7', employeeName: 'Hendra Wijaya', department: 'Product', rewardType: 'Employee of the Month', description: 'Kepemimpinan luar biasa dalam peluncuran produk baru', givenBy: 'CEO', date: '2024-01-08', points: 1000 },
  { id: '3', employeeId: '6', employeeName: 'Maya Sari', department: 'Marketing', rewardType: 'Voucher Belanja', amount: 500000, description: 'Kampanye marketing terbaik 2023', givenBy: 'VP Marketing', date: '2024-01-05', points: 300 },
  { id: '4', employeeId: '2', employeeName: 'Siti Rahayu', department: 'Human Resources', rewardType: 'Penghargaan Dedikasi', description: '5 tahun pengabdian kepada perusahaan', givenBy: 'Direktur HR', date: '2024-01-01', points: 750 },
  { id: '5', employeeId: '4', employeeName: 'Dewi Kartika', department: 'Design', rewardType: 'Bonus Proyek', amount: 2000000, description: 'Desain UI/UX terbaik untuk aplikasi mobile', givenBy: 'CTO', date: '2023-12-28', points: 400 },
];

export const mockNotifications: Notification[] = [
  { id: '1', title: 'Kasbon Baru', message: 'Ahmad Fauzi mengajukan kasbon Rp 3.000.000', time: '5 menit lalu', read: false, type: 'info' },
  { id: '2', title: 'Payroll Selesai', message: 'Proses payroll Januari 2024 telah selesai', time: '1 jam lalu', read: false, type: 'success' },
  { id: '3', title: 'Karyawan Terlambat', message: '3 karyawan terlambat hari ini', time: '2 jam lalu', read: false, type: 'warning' },
  { id: '4', title: 'Karyawan Baru', message: 'Indah Permata telah bergabung di Engineering', time: '1 hari lalu', read: true, type: 'success' },
  { id: '5', title: 'Persetujuan Cuti', message: 'Cuti Dewi Kartika telah disetujui', time: '2 hari lalu', read: true, type: 'success' },
];

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const generateHeatmapData = () => {
  const data = [];
  const today = new Date();
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const dayOfWeek = date.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const hadir = isWeekend ? 0 : Math.floor(Math.random() * 3) + 7;
    data.push({
      date: date.toISOString().split('T')[0],
      hadir,
      total: 10,
      percentage: isWeekend ? 0 : Math.round((hadir / 10) * 100),
    });
  }
  return data;
};
