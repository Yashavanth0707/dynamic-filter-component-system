import React from 'react';
import { Box, TextField, Typography, InputAdornment } from '@mui/material';
import type { FilterValue } from '../../../types/filter.types';

interface Props {
  value: FilterValue;
  onChange: (value: FilterValue) => void;
}

export const AmountRangeInput: React.FC<Props> = ({ value, onChange }) => (
  <Box display="flex" gap={1} alignItems="center">
    <TextField
      size="small"
      type="number"
      label="Min"
      placeholder="0"
      value={value.amountMin ?? ''}
      onChange={e => {
        const v = e.target.value === '' ? undefined : Number(e.target.value);
        onChange({ ...value, amountMin: v });
      }}
      InputProps={{ startAdornment: <InputAdornment position="start">$</InputAdornment> }}
      sx={{ minWidth: 140 }}
    />
    <Typography variant="body2">—</Typography>
    <TextField
      size="small"
      type="number"
      label="Max"
      placeholder="∞"
      value={value.amountMax ?? ''}
      onChange={e => {
        const v = e.target.value === '' ? undefined : Number(e.target.value);
        onChange({ ...value, amountMax: v });
      }}
      InputProps={{ startAdornment: <InputAdornment position="start">$</InputAdornment> }}
      sx={{ minWidth: 140 }}
    />
  </Box>
);
