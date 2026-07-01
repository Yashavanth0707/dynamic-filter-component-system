import React from 'react';
import {
  Table, TableHead, TableRow, TableCell, TableBody, TableContainer,
  Paper, TableSortLabel, Chip, Tooltip, Avatar, Box, Typography
} from '@mui/material';
import type { Employee } from '../../types/employee.types';
import type { SortState } from '../../types/table.types';
import { NoResults } from './NoResults';

interface Props {
  data: Employee[];
  sort: SortState | null;
  onSort: (column: string) => void;
}

const COLUMNS = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'department', label: 'Department', sortable: true },
  { key: 'role', label: 'Role', sortable: true },
  { key: 'salary', label: 'Salary', sortable: true },
  { key: 'joinDate', label: 'Join Date', sortable: true },
  { key: 'isActive', label: 'Status', sortable: false },
  { key: 'skills', label: 'Skills', sortable: false },
  { key: 'address.city', label: 'City', sortable: true },
  { key: 'projects', label: 'Projects', sortable: true },
  { key: 'performanceRating', label: 'Rating', sortable: true },
];

const DEPT_COLORS: Record<string, 'primary' | 'secondary' | 'success' | 'warning' | 'info' | 'error' | 'default'> = {
  Engineering: 'primary',
  Product: 'secondary',
  Marketing: 'success',
  HR: 'warning',
  Finance: 'info',
  Design: 'error',
  Sales: 'default',
};

function getInitials(name: string) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

function formatSalary(n: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);
}

export const DataTable: React.FC<Props> = ({ data, sort, onSort }) => {
  if (data.length === 0) return <NoResults />;

  return (
    <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 2 }}>
      <Table size="small" stickyHeader>
        <TableHead>
          <TableRow>
            {COLUMNS.map(col => (
              <TableCell key={col.key} sx={{ fontWeight: 700, bgcolor: 'grey.50', whiteSpace: 'nowrap' }}>
                {col.sortable ? (
                  <TableSortLabel
                    active={sort?.column === col.key}
                    direction={sort?.column === col.key ? sort.direction : 'asc'}
                    onClick={() => onSort(col.key)}
                  >
                    {col.label}
                  </TableSortLabel>
                ) : col.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map(row => (
            <TableRow key={row.id} hover>
              <TableCell>
                <Box display="flex" alignItems="center" gap={1}>
                  <Avatar sx={{ width: 32, height: 32, fontSize: 12, bgcolor: 'primary.main' }}>
                    {getInitials(row.name)}
                  </Avatar>
                  <Box>
                    <Typography variant="body2" fontWeight={600} noWrap>{row.name}</Typography>
                    <Typography variant="caption" color="text.secondary" noWrap>{row.email}</Typography>
                  </Box>
                </Box>
              </TableCell>
              <TableCell>
                <Chip
                  label={row.department}
                  size="small"
                  color={DEPT_COLORS[row.department] ?? 'default'}
                  variant="outlined"
                />
              </TableCell>
              <TableCell>
                <Typography variant="body2" noWrap sx={{ maxWidth: 180 }}>{row.role}</Typography>
              </TableCell>
              <TableCell>
                <Typography variant="body2" fontWeight={500}>{formatSalary(row.salary)}</Typography>
              </TableCell>
              <TableCell>
                <Typography variant="body2" noWrap>{row.joinDate}</Typography>
              </TableCell>
              <TableCell>
                <Chip
                  label={row.isActive ? 'Active' : 'Inactive'}
                  size="small"
                  color={row.isActive ? 'success' : 'default'}
                />
              </TableCell>
              <TableCell>
                <Box display="flex" gap={0.5} flexWrap="wrap" sx={{ maxWidth: 200 }}>
                  {row.skills.slice(0, 3).map(s => (
                    <Chip key={s} label={s} size="small" variant="outlined" sx={{ fontSize: 10 }} />
                  ))}
                  {row.skills.length > 3 && (
                    <Tooltip title={row.skills.slice(3).join(', ')}>
                      <Chip label={'+' + (row.skills.length - 3)} size="small" sx={{ fontSize: 10 }} />
                    </Tooltip>
                  )}
                </Box>
              </TableCell>
              <TableCell>
                <Typography variant="body2" noWrap>{row.address.city}, {row.address.state}</Typography>
              </TableCell>
              <TableCell align="center">
                <Typography variant="body2">{row.projects}</Typography>
              </TableCell>
              <TableCell>
                <Box display="flex" alignItems="center" gap={0.5}>
                  <Typography variant="body2" fontWeight={600}
                    color={row.performanceRating >= 4.5 ? 'success.main' : row.performanceRating >= 3.5 ? 'text.primary' : 'error.main'}>
                    {row.performanceRating.toFixed(1)}
                  </Typography>
                  <Typography variant="caption" color="text.disabled">/ 5</Typography>
                </Box>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
