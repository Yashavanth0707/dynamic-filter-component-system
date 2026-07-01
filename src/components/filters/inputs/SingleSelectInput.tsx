import React from 'react';
import { FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import type { FilterValue, SelectOption } from '../../../types/filter.types';

interface Props {
  value: FilterValue;
  options: SelectOption[];
  onChange: (value: FilterValue) => void;
}

export const SingleSelectInput: React.FC<Props> = ({ value, options, onChange }) => (
  <FormControl size="small" sx={{ minWidth: 180 }}>
    <InputLabel>Select value</InputLabel>
    <Select
      label="Select value"
      value={String(value.selected ?? '')}
      onChange={e => onChange({ ...value, selected: e.target.value })}
    >
      <MenuItem value=""><em>Any</em></MenuItem>
      {options.map(opt => (
        <MenuItem key={String(opt.value)} value={String(opt.value)}>{opt.label}</MenuItem>
      ))}
    </Select>
  </FormControl>
);
