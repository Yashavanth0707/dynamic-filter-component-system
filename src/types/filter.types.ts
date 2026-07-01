export type FieldType =
  | 'text'
  | 'number'
  | 'date'
  | 'amount'
  | 'singleSelect'
  | 'multiSelect'
  | 'boolean';

export type TextOperator = 'equals' | 'contains' | 'startsWith' | 'endsWith' | 'doesNotContain';
export type NumberOperator = 'equals' | 'greaterThan' | 'lessThan' | 'greaterThanOrEqual' | 'lessThanOrEqual';
export type DateOperator = 'between' | 'before' | 'after' | 'last30Days';
export type AmountOperator = 'between';
export type SelectOperator = 'is' | 'isNot';
export type MultiSelectOperator = 'in' | 'notIn';
export type BooleanOperator = 'is';

export type FilterOperator =
  | TextOperator
  | NumberOperator
  | DateOperator
  | AmountOperator
  | SelectOperator
  | MultiSelectOperator
  | BooleanOperator;

export interface SelectOption {
  label: string;
  value: string | number | boolean;
}

export interface FieldDefinition {
  key: string;
  label: string;
  type: FieldType;
  options?: SelectOption[];
}

export interface FilterValue {
  text?: string;
  number?: number;
  dateFrom?: string;
  dateTo?: string;
  amountMin?: number;
  amountMax?: number;
  selected?: string | number | boolean;
  multiSelected?: Array<string | number | boolean>;
  boolean?: boolean;
}

export interface FilterCondition {
  id: string;
  fieldKey: string;
  operator: FilterOperator;
  value: FilterValue;
}

export interface FilterConfig {
  fields: FieldDefinition[];
}

export interface OperatorOption {
  value: FilterOperator;
  label: string;
}
