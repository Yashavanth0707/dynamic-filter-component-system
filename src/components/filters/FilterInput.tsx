import React from 'react';
import type { FieldDefinition, FilterValue, FilterOperator } from '../../types/filter.types';
import { TextFilterInput } from './inputs/TextFilterInput';
import { NumberFilterInput } from './inputs/NumberFilterInput';
import { DateRangeInput } from './inputs/DateRangeInput';
import { AmountRangeInput } from './inputs/AmountRangeInput';
import { SingleSelectInput } from './inputs/SingleSelectInput';
import { MultiSelectInput } from './inputs/MultiSelectInput';
import { BooleanInput } from './inputs/BooleanInput';

interface Props {
  field: FieldDefinition;
  operator: FilterOperator;
  value: FilterValue;
  onChange: (value: FilterValue) => void;
}

export const FilterInput: React.FC<Props> = ({ field, operator, value, onChange }) => {
  switch (field.type) {
    case 'text':
      return <TextFilterInput value={value} onChange={onChange} />;
    case 'number':
      return <NumberFilterInput value={value} onChange={onChange} />;
    case 'date':
      return <DateRangeInput value={value} operator={operator} onChange={onChange} />;
    case 'amount':
      return <AmountRangeInput value={value} onChange={onChange} />;
    case 'singleSelect':
      return <SingleSelectInput value={value} options={field.options ?? []} onChange={onChange} />;
    case 'multiSelect':
      return <MultiSelectInput value={value} options={field.options ?? []} onChange={onChange} />;
    case 'boolean':
      return <BooleanInput value={value} onChange={onChange} />;
    default:
      return null;
  }
};
