import type { FieldType, OperatorOption } from '../types/filter.types';

export const OPERATOR_OPTIONS: Record<FieldType, OperatorOption[]> = {
  text: [
    { value: 'contains', label: 'Contains' },
    { value: 'equals', label: 'Equals' },
    { value: 'startsWith', label: 'Starts With' },
    { value: 'endsWith', label: 'Ends With' },
    { value: 'doesNotContain', label: 'Does Not Contain' },
  ],
  number: [
    { value: 'equals', label: 'Equals' },
    { value: 'greaterThan', label: 'Greater Than' },
    { value: 'lessThan', label: 'Less Than' },
    { value: 'greaterThanOrEqual', label: 'Greater Than or Equal' },
    { value: 'lessThanOrEqual', label: 'Less Than or Equal' },
  ],
  date: [
    { value: 'between', label: 'Between' },
    { value: 'before', label: 'Before' },
    { value: 'after', label: 'After' },
    { value: 'last30Days', label: 'Last 30 Days' },
  ],
  amount: [
    { value: 'between', label: 'Between' },
  ],
  singleSelect: [
    { value: 'is', label: 'Is' },
    { value: 'isNot', label: 'Is Not' },
  ],
  multiSelect: [
    { value: 'in', label: 'In' },
    { value: 'notIn', label: 'Not In' },
  ],
  boolean: [
    { value: 'is', label: 'Is' },
  ],
};

export const getDefaultOperator = (type: FieldType): string => {
  return OPERATOR_OPTIONS[type][0].value;
};
