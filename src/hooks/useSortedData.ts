import { useMemo, useState } from 'react';
import type { SortState } from '../types/table.types';
import { getNestedValue } from '../utils/nestedAccessor';

export function useSortedData<T extends Record<string, unknown>>(data: T[]) {
  const [sort, setSort] = useState<SortState | null>(null);

  const sorted = useMemo(() => {
    if (!sort) return data;
    return [...data].sort((a, b) => {
      const av = getNestedValue(a, sort.column);
      const bv = getNestedValue(b, sort.column);
      const aStr = String(av ?? '');
      const bStr = String(bv ?? '');
      const cmp = isNaN(Number(aStr)) || isNaN(Number(bStr))
        ? aStr.localeCompare(bStr)
        : Number(aStr) - Number(bStr);
      return sort.direction === 'asc' ? cmp : -cmp;
    });
  }, [data, sort]);

  const handleSort = (column: string) => {
    setSort(prev => {
      if (prev?.column === column) {
        return prev.direction === 'asc' ? { column, direction: 'desc' } : null;
      }
      return { column, direction: 'asc' };
    });
  };

  return { sorted, sort, handleSort };
}
