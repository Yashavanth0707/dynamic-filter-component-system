import React from 'react';
import { TextField } from '@mui/material';
import type { FilterValue } from '../../../types/filter.types';

interface Props {
  value: FilterValue;
  onChange: (value: FilterValue) => void;
}

export const TextFilterInput: React.FC<Props> = ({ value, onChange }) => (
  <TextField
    size="small"
    placeholder="Enter value..."
    value={value.text ?? ''}
    onChange={e => onChange({ ...value, text: e.target.value })}
    sx={{ minWidth: 200 }}
  />
);
