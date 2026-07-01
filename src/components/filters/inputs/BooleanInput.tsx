import React from 'react';
import { ToggleButton, ToggleButtonGroup } from '@mui/material';
import type { FilterValue } from '../../../types/filter.types';

interface Props {
  value: FilterValue;
  onChange: (value: FilterValue) => void;
}

export const BooleanInput: React.FC<Props> = ({ value, onChange }) => (
  <ToggleButtonGroup
    size="small"
    exclusive
    value={value.boolean === undefined ? null : value.boolean}
    onChange={(_e, val) => {
      if (val === null) onChange({ ...value, boolean: undefined });
      else onChange({ ...value, boolean: val as boolean });
    }}
  >
    <ToggleButton value={true} color="success">Active</ToggleButton>
    <ToggleButton value={false} color="error">Inactive</ToggleButton>
  </ToggleButtonGroup>
);
