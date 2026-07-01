export type SortDirection = 'asc' | 'desc';

export interface ColumnDefinition<T = Record<string, unknown>> {
  key: string;
  label: string;
  sortable?: boolean;
  width?: number | string;
  render?: (value: unknown, row: T) => React.ReactNode;
}

export interface SortState {
  column: string;
  direction: SortDirection;
}
