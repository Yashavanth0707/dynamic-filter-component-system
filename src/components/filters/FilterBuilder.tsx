import React from 'react';
import { Box, Button, Typography, Divider, Collapse } from '@mui/material';
import { Plus, X, SlidersHorizontal } from 'lucide-react';
import type { FilterCondition, FilterOperator, FilterValue, FieldDefinition } from '../../types/filter.types';
import { FilterRow } from './FilterRow';

interface Props {
  fields: FieldDefinition[];
  conditions: FilterCondition[];
  onAdd: () => void;
  onRemove: (id: string) => void;
  onClearAll: () => void;
  onFieldChange: (id: string, fieldKey: string, fields: FieldDefinition[]) => void;
  onOperatorChange: (id: string, operator: FilterOperator) => void;
  onValueChange: (id: string, value: FilterValue) => void;
  open: boolean;
}

export const FilterBuilder: React.FC<Props> = ({
  fields, conditions, onAdd, onRemove, onClearAll,
  onFieldChange, onOperatorChange, onValueChange, open
}) => {
  return (
    <Collapse in={open}>
      <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2, p: 2, mb: 2, bgcolor: 'background.paper' }}>
        <Box display="flex" alignItems="center" justifyContent="space-between" mb={1.5}>
          <Box display="flex" alignItems="center" gap={1}>
            <SlidersHorizontal size={18} />
            <Typography variant="subtitle2" fontWeight={600}>Filter Conditions</Typography>
            {conditions.length > 0 && (
              <Typography variant="caption" color="primary.main" sx={{ bgcolor: 'primary.50', px: 1, py: 0.25, borderRadius: 10 }}>
                {conditions.length} active
              </Typography>
            )}
          </Box>
          {conditions.length > 0 && (
            <Button startIcon={<X size={14} />} size="small" onClick={onClearAll} color="inherit">
              Clear All
            </Button>
          )}
        </Box>

        {conditions.length > 0 && <Divider sx={{ mb: 1.5 }} />}

        <Box display="flex" flexDirection="column" gap={1}>
          {conditions.map(condition => (
            <FilterRow
              key={condition.id}
              condition={condition}
              fields={fields}
              onFieldChange={onFieldChange}
              onOperatorChange={onOperatorChange}
              onValueChange={onValueChange}
              onRemove={onRemove}
            />
          ))}
        </Box>

        <Box mt={conditions.length > 0 ? 1.5 : 0}>
          <Button
            startIcon={<Plus size={16} />}
            size="small"
            variant="outlined"
            onClick={onAdd}
          >
            Add Filter
          </Button>
        </Box>
      </Box>
    </Collapse>
  );
};
