import React, { useState } from 'react';
import { Box, Container, GlobalStyles } from '@mui/material';
import { employeesData } from './data/employees';
import { employeeFilterConfig } from './config/employeeFilterConfig';
import { useFilters } from './hooks/useFilters';
import { useFilteredData } from './hooks/useFilteredData';
import { useSortedData } from './hooks/useSortedData';
import { FilterBuilder } from './components/filters/FilterBuilder';
import { DataTable } from './components/table/DataTable';
import { TableToolbar } from './components/table/TableToolbar';
import { exportToCSV, exportToJSON } from './utils/exportUtils';
import type { Employee } from './types/employee.types';
import { isConditionComplete } from './utils/filterEngine';

const data = employeesData as unknown as Record<string, unknown>[];

export default function App() {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const { conditions, addCondition, removeCondition, clearAll, updateField, updateOperator, updateValue } = useFilters(employeeFilterConfig.fields);
  const filteredData = useFilteredData(data, conditions);
  const { sorted, sort, handleSort } = useSortedData(filteredData);
  const activeFilterCount = conditions.filter(isConditionComplete).length;

  return (
    <>
      <GlobalStyles styles={{ body: { margin: 0, backgroundColor: '#f8fafc' } }} />
      <Box sx={{ minHeight: '100vh', py: 4 }}>
        <Container maxWidth="xl">
          <TableToolbar
            total={employeesData.length}
            filtered={filteredData.length}
            activeFilterCount={activeFilterCount}
            onToggleFilters={() => setFiltersOpen(v => !v)}
            onExportCSV={() => exportToCSV(filteredData as unknown as Employee[])}
            onExportJSON={() => exportToJSON(filteredData as unknown as Employee[])}
            filtersOpen={filtersOpen}
          />
          <FilterBuilder
            fields={employeeFilterConfig.fields}
            conditions={conditions}
            onAdd={addCondition}
            onRemove={removeCondition}
            onClearAll={clearAll}
            onFieldChange={updateField}
            onOperatorChange={updateOperator}
            onValueChange={updateValue}
            open={filtersOpen}
          />
          <DataTable
            data={sorted as unknown as Employee[]}
            sort={sort}
            onSort={handleSort}
          />
        </Container>
      </Box>
    </>
  );
}
