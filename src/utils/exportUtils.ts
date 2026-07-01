import type { Employee } from '../types/employee.types';

export function exportToCSV(data: Employee[], filename = 'employees.csv'): void {
  if (data.length === 0) return;
  const headers = ['ID', 'Name', 'Email', 'Department', 'Role', 'Salary', 'Join Date', 'Active', 'Skills', 'City', 'State', 'Projects', 'Performance Rating'];
  const rows = data.map(e => [
    e.id, e.name, e.email, e.department, e.role, e.salary,
    e.joinDate, e.isActive, e.skills.join('; '),
    e.address.city, e.address.state, e.projects, e.performanceRating,
  ]);
  const csv = [headers, ...rows].map(r => r.map(v => JSON.stringify(v)).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}

export function exportToJSON(data: Employee[], filename = 'employees.json'): void {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}
