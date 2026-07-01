import { useMemo } from 'react';
import type { FilterCondition } from '../types/filter.types';
import { applyFilters } from '../utils/filterEngine';

export function useFilteredData<T extends Record<string, unknown>>(
  data: T[],
  conditions: FilterCondition[]
): T[] {
  return useMemo(() => applyFilters(data, conditions), [data, conditions]);
}
