import React from 'react';
import { Box, TextField, Typography } from '@mui/material';
import type { FilterValue, DateOperator } from '../../../types/filter.types';

interface Props {
  value: FilterValue;
  operator: string;
  onChange: (value: FilterValue) => void;
}

export const DateRangeInput: React.FC<Props> = ({ value, operator, onChange }) => {
  if (operator === 'last30Days') {
    return <Typography variant="body2" color="text.secondary" sx={{ alignSelf: 'center' }}>Last 30 days from today</Typography>;
  }

  const showFrom = operator === 'between' || operator === 'after';
  const showTo = operator === 'between' || operator === 'before';

  return (
    <Box display="flex" gap={1} alignItems="center">
      {showFrom && (
        <TextField
          size="small"
          type="date"
          label="From"
          value={value.dateFrom ?? ''}
          onChange={e => onChange({ ...value, dateFrom: e.target.value })}
          InputLabelProps={{ shrink: true }}
          sx={{ minWidth: 160 }}
        />
      )}
      {operator === 'between' && <Typography variant="body2">—</Typography>}
      {showTo && (
        <TextField
          size="small"
          type="date"
          label="To"
          value={value.dateTo ?? ''}
          onChange={e => onChange({ ...value, dateTo: e.target.value })}
          InputLabelProps={{ shrink: true }}
          sx={{ minWidth: 160 }}
        />
      )}
    </Box>
  );
};
