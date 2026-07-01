import React from 'react';
import { Box, Typography, Button, Badge, Chip } from '@mui/material';
import { Filter, Download, FileJson } from 'lucide-react';

interface Props {
  total: number;
  filtered: number;
  activeFilterCount: number;
  onToggleFilters: () => void;
  onExportCSV: () => void;
  onExportJSON: () => void;
  filtersOpen: boolean;
}

export const TableToolbar: React.FC<Props> = ({
  total, filtered, activeFilterCount, onToggleFilters, onExportCSV, onExportJSON, filtersOpen
}) => {
  const isFiltered = filtered < total;
  return (
    <Box display="flex" alignItems="center" justifyContent="space-between" mb={2} flexWrap="wrap" gap={1}>
      <Box display="flex" alignItems="center" gap={2}>
        <Typography variant="h6" fontWeight={700}>Employee Directory</Typography>
        <Box display="flex" alignItems="center" gap={1}>
          {isFiltered ? (
            <>
              <Chip label={filtered} size="small" color="primary" />
              <Typography variant="body2" color="text.secondary">of {total} records</Typography>
            </>
          ) : (
            <Typography variant="body2" color="text.secondary">{total} records</Typography>
          )}
        </Box>
      </Box>

      <Box display="flex" gap={1}>
        <Badge badgeContent={activeFilterCount} color="primary" invisible={activeFilterCount === 0}>
          <Button
            variant={filtersOpen ? 'contained' : 'outlined'}
            startIcon={<Filter size={16} />}
            onClick={onToggleFilters}
            size="small"
          >
            Filters
          </Button>
        </Badge>
        <Button variant="outlined" startIcon={<Download size={16} />} onClick={onExportCSV} size="small">
          CSV
        </Button>
        <Button variant="outlined" startIcon={<FileJson size={16} />} onClick={onExportJSON} size="small">
          JSON
        </Button>
      </Box>
    </Box>
  );
};
