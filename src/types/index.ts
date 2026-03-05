export type Module = 
  | 'dashboard' 
  | 'portal' 
  | 'absensi' 
  | 'karyawan' 
  | 'payroll' 
  | 'kasbon' 
  | 'reward' 
  | 'pengaturan';

export interface Employee {
  id: string;
  name: string;
  position: string;
  department: string;
  status: 'active' | 'inactive';
  joinDate: string;
  email: string;
  phone: string;
  avatar?: string;
  salary: number;
  nik: string;
  address: string;
  birthDate: string;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  clockIn: string;
  clockOut: string;
  status: 'hadir' | 'terlambat' | 'izin' | 'alpha';
  location: string;
  date: string;
}

export interface PayrollRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  gajiPokok: number;
  tunjangan: number;
  potongan: number;
  kasbon: number;
  bpjs: number;
  totalBersih: number;
  status: 'pending' | 'processed' | 'paid';
  period: string;
}

export interface KasbonRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  amount: number;
  reason: string;
  submittedDate: string;
  installments: number;
  status: 'pending' | 'approved' | 'rejected' | 'lunas';
  paidAmount: number;
  note?: string;
}

export interface RewardRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  rewardType: string;
  amount?: number;
  description: string;
  givenBy: string;
  date: string;
  points: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'info' | 'success' | 'warning' | 'error';
}
