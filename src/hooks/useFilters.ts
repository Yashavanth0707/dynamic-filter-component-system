import { useState, useCallback } from 'react';
import type { FilterCondition, FilterValue, FilterOperator } from '../types/filter.types';
import { getDefaultOperator } from '../config/operatorConfig';
import type { FieldDefinition } from '../types/filter.types';

let idCounter = 0;
const genId = () => String(++idCounter);

export function useFilters(fields: FieldDefinition[]) {
  const [conditions, setConditions] = useState<FilterCondition[]>([]);

  const addCondition = useCallback(() => {
    if (fields.length === 0) return;
    const field = fields[0];
    setConditions(prev => [...prev, {
      id: genId(),
      fieldKey: field.key,
      operator: getDefaultOperator(field.type) as FilterOperator,
      value: {},
    }]);
  }, [fields]);

  const removeCondition = useCallback((id: string) => {
    setConditions(prev => prev.filter(c => c.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    setConditions([]);
  }, []);

  const updateField = useCallback((id: string, fieldKey: string, fields: FieldDefinition[]) => {
    const field = fields.find(f => f.key === fieldKey);
    if (!field) return;
    setConditions(prev => prev.map(c => c.id === id ? {
      ...c,
      fieldKey,
      operator: getDefaultOperator(field.type) as FilterOperator,
      value: {},
    } : c));
  }, []);

  const updateOperator = useCallback((id: string, operator: FilterOperator) => {
    setConditions(prev => prev.map(c => c.id === id ? { ...c, operator, value: {} } : c));
  }, []);

  const updateValue = useCallback((id: string, value: FilterValue) => {
    setConditions(prev => prev.map(c => c.id === id ? { ...c, value } : c));
  }, []);

  return { conditions, addCondition, removeCondition, clearAll, updateField, updateOperator, updateValue };
}
