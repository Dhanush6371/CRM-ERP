import type { Employee, Department, AttendanceRecord, LeaveRequest, PayrollRecord, JobPosting } from '@/types/erp';
import { pick, randInt, makeDate, makeFutureDate, makeAvatar, makeEmail, makePhone, fullName, departments } from './helpers';

export const employees: Employee[] = Array.from({ length: 60 }, (_, i) => ({
  id: `EMP-${String(i + 1).padStart(4, '0')}`,
  name: fullName(i + 1),
  email: makeEmail(fullName(i + 1)),
  phone: makePhone(i + 5),
  department: pick(departments, i),
  position: pick(['Manager', 'Senior Specialist', 'Specialist', 'Director', 'Analyst', 'Lead', 'Coordinator', 'Associate'], i),
  status: i % 7 === 0 ? 'On Leave' : i % 11 === 0 ? 'Inactive' : 'Active',
  hireDate: makeDate(randInt(30, 1000, i + 1)),
  salary: randInt(40000, 180000, i + 2),
  avatar: makeAvatar(i + 400),
}));

export const erpDepartments: Department[] = departments.map((dept, i) => ({
  id: `DEPT-${String(i + 1).padStart(4, '0')}`,
  name: dept,
  manager: fullName(i + 10),
  employees: randInt(5, 40, i + 1),
  budget: randInt(100000, 1000000, i + 2) * 10,
}));

export const attendanceRecords: AttendanceRecord[] = Array.from({ length: 40 }, (_, i) => ({
  id: `ATT-${String(i + 1).padStart(4, '0')}`,
  employee: fullName(i + 1),
  date: makeDate(randInt(0, 5, i + 1)),
  checkIn: `${randInt(8, 10, i + 2)}:${i % 2 === 0 ? '00' : '30'}`,
  checkOut: `${randInt(17, 19, i + 3)}:${i % 2 === 0 ? '00' : '30'}`,
  hours: randInt(7, 10, i + 4),
  status: pick(['Present', 'Late', 'Absent', 'Remote'] as const, i),
}));

export const leaveRequests: LeaveRequest[] = Array.from({ length: 25 }, (_, i) => ({
  id: `LV-${String(i + 1).padStart(4, '0')}`,
  employee: fullName(i + 1),
  type: pick(['Annual', 'Sick', 'Personal', 'Maternity', 'Unpaid'] as const, i),
  startDate: makeFutureDate(randInt(1, 30, i + 1)),
  endDate: makeFutureDate(randInt(3, 40, i + 2)),
  days: randInt(1, 14, i + 3),
  status: pick(['Pending', 'Approved', 'Refused'] as const, i),
  reason: pick(['Family vacation', 'Medical appointment', 'Personal matter', 'Conference attendance', 'Rest and recovery'], i),
}));

export const payrollRecords: PayrollRecord[] = Array.from({ length: 30 }, (_, i) => {
  const gross = randInt(4000, 15000, i + 1);
  const deductions = Math.floor(gross * 0.25);
  return {
    id: `PR-${String(i + 1).padStart(4, '0')}`,
    employee: fullName(i + 1),
    period: pick(['January 2024', 'February 2024', 'March 2024', 'April 2024', 'May 2024', 'June 2024'], i),
    gross,
    deductions,
    net: gross - deductions,
    status: pick(['Draft', 'Confirmed', 'Paid'] as const, i),
  };
});

export const jobPostings: JobPosting[] = Array.from({ length: 15 }, (_, i) => ({
  id: `JOB-${String(i + 1).padStart(4, '0')}`,
  title: pick(['Senior Software Engineer', 'Product Manager', 'UX Designer', 'Data Analyst', 'Sales Representative', 'Marketing Specialist', 'HR Coordinator', 'Financial Analyst', 'DevOps Engineer', 'Customer Success Manager'], i),
  department: pick(departments, i),
  type: pick(['Full-time', 'Part-time', 'Contract', 'Intern'] as const, i),
  applicants: randInt(5, 80, i + 1),
  postedDate: makeDate(randInt(5, 60, i + 2)),
  status: pick(['Open', 'Closed', 'On Hold'] as const, i),
}));
