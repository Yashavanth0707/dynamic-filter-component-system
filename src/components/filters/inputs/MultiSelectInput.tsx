import React from 'react';
import { FormControl, InputLabel, Select, MenuItem, Checkbox, ListItemText, Chip, Box } from '@mui/material';
import type { FilterValue, SelectOption } from '../../../types/filter.types';

interface Props {
  value: FilterValue;
  options: SelectOption[];
  onChange: (value: FilterValue) => void;
}

export const MultiSelectInput: React.FC<Props> = ({ value, options, onChange }) => {
  const selected = (value.multiSelected ?? []).map(String);

  return (
    <FormControl size="small" sx={{ minWidth: 220 }}>
      <InputLabel>Select values</InputLabel>
      <Select
        multiple
        label="Select values"
        value={selected}
        onChange={e => {
          const val = e.target.value as string[];
          onChange({ ...value, multiSelected: val });
        }}
        renderValue={sel => (
          <Box display="flex" flexWrap="wrap" gap={0.5}>
            {(sel as string[]).map(v => <Chip key={v} label={v} size="small" />)}
          </Box>
        )}
      >
        {options.map(opt => (
          <MenuItem key={String(opt.value)} value={String(opt.value)}>
            <Checkbox checked={selected.includes(String(opt.value))} />
            <ListItemText primary={opt.label} />
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};
