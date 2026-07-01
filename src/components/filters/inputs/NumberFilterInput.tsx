import React from 'react';
import { TextField } from '@mui/material';
import type { FilterValue } from '../../../types/filter.types';

interface Props {
  value: FilterValue;
  onChange: (value: FilterValue) => void;
}

export const NumberFilterInput: React.FC<Props> = ({ value, onChange }) => (
  <TextField
    size="small"
    type="number"
    placeholder="Enter number..."
    value={value.number ?? ''}
    onChange={e => {
      const num = e.target.value === '' ? undefined : Number(e.target.value);
      onChange({ ...value, number: num });
    }}
    sx={{ minWidth: 160 }}
    inputProps={{ step: 'any' }}
  />
);
