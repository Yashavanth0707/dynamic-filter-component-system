import React from 'react';
import {
  Box, FormControl, InputLabel, Select, MenuItem, IconButton, Paper
} from '@mui/material';
import { Trash2 } from 'lucide-react';
import type { FilterCondition, FilterOperator, FieldDefinition } from '../../types/filter.types';
import { OPERATOR_OPTIONS } from '../../config/operatorConfig';
import { FilterInput } from './FilterInput';

interface Props {
  condition: FilterCondition;
  fields: FieldDefinition[];
  onFieldChange: (id: string, fieldKey: string, fields: FieldDefinition[]) => void;
  onOperatorChange: (id: string, operator: FilterOperator) => void;
  onValueChange: (id: string, value: import('../../types/filter.types').FilterValue) => void;
  onRemove: (id: string) => void;
}

export const FilterRow: React.FC<Props> = ({
  condition, fields, onFieldChange, onOperatorChange, onValueChange, onRemove
}) => {
  const selectedField = fields.find(f => f.key === condition.fieldKey) ?? fields[0];
  const operators = OPERATOR_OPTIONS[selectedField.type] ?? [];

  return (
    <Paper variant="outlined" sx={{ p: 1.5, display: 'flex', gap: 1.5, alignItems: 'flex-start', flexWrap: 'wrap', borderRadius: 2 }}>
      <FormControl size="small" sx={{ minWidth: 180 }}>
        <InputLabel>Field</InputLabel>
        <Select
          label="Field"
          value={condition.fieldKey}
          onChange={e => onFieldChange(condition.id, e.target.value, fields)}
        >
          {fields.map(f => <MenuItem key={f.key} value={f.key}>{f.label}</MenuItem>)}
        </Select>
      </FormControl>

      <FormControl size="small" sx={{ minWidth: 180 }}>
        <InputLabel>Operator</InputLabel>
        <Select
          label="Operator"
          value={condition.operator}
          onChange={e => onOperatorChange(condition.id, e.target.value as FilterOperator)}
        >
          {operators.map(op => <MenuItem key={op.value} value={op.value}>{op.label}</MenuItem>)}
        </Select>
      </FormControl>

      <Box sx={{ display: 'flex', alignItems: 'center', flex: 1, minWidth: 200 }}>
        <FilterInput
          field={selectedField}
          operator={condition.operator}
          value={condition.value}
          onChange={val => onValueChange(condition.id, val)}
        />
      </Box>

      <IconButton onClick={() => onRemove(condition.id)} size="small" color="error" sx={{ mt: 0.5 }}>
        <Trash2 size={18} />
      </IconButton>
    </Paper>
  );
};
