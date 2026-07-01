import type { FilterCondition, FilterValue, FilterOperator } from '../types/filter.types';
import { getNestedValue } from './nestedAccessor';

function applyTextFilter(value: unknown, operator: FilterOperator, filterVal: FilterValue): boolean {
  const str = String(value ?? '').toLowerCase();
  const target = (filterVal.text ?? '').toLowerCase();
  if (!target) return true;
  switch (operator) {
    case 'equals': return str === target;
    case 'contains': return str.includes(target);
    case 'startsWith': return str.startsWith(target);
    case 'endsWith': return str.endsWith(target);
    case 'doesNotContain': return !str.includes(target);
    default: return true;
  }
}

function applyNumberFilter(value: unknown, operator: FilterOperator, filterVal: FilterValue): boolean {
  const num = Number(value);
  if (isNaN(num)) return false;
  const target = filterVal.number;
  if (target === undefined || target === null) return true;
  switch (operator) {
    case 'equals': return num === target;
    case 'greaterThan': return num > target;
    case 'lessThan': return num < target;
    case 'greaterThanOrEqual': return num >= target;
    case 'lessThanOrEqual': return num <= target;
    default: return true;
  }
}

function applyDateFilter(value: unknown, operator: FilterOperator, filterVal: FilterValue): boolean {
  if (!value) return false;
  const date = new Date(String(value));
  if (isNaN(date.getTime())) return false;

  if (operator === 'last30Days') {
    const now = new Date();
    const cutoff = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    return date >= cutoff && date <= now;
  }

  const from = filterVal.dateFrom ? new Date(filterVal.dateFrom) : null;
  const to = filterVal.dateTo ? new Date(filterVal.dateTo) : null;

  switch (operator) {
    case 'between':
      if (from && to) return date >= from && date <= to;
      if (from) return date >= from;
      if (to) return date <= to;
      return true;
    case 'before': return to ? date < to : true;
    case 'after': return from ? date > from : true;
    default: return true;
  }
}

function applyAmountFilter(value: unknown, operator: FilterOperator, filterVal: FilterValue): boolean {
  const num = Number(value);
  if (isNaN(num)) return false;
  const { amountMin, amountMax } = filterVal;
  if (operator === 'between') {
    if (amountMin !== undefined && amountMax !== undefined) return num >= amountMin && num <= amountMax;
    if (amountMin !== undefined) return num >= amountMin;
    if (amountMax !== undefined) return num <= amountMax;
  }
  return true;
}

function applySingleSelectFilter(value: unknown, operator: FilterOperator, filterVal: FilterValue): boolean {
  const selected = filterVal.selected;
  if (selected === undefined || selected === null || selected === '') return true;
  const matches = String(value) === String(selected);
  return operator === 'is' ? matches : !matches;
}

function applyMultiSelectFilter(value: unknown, operator: FilterOperator, filterVal: FilterValue): boolean {
  const selected = filterVal.multiSelected ?? [];
  if (selected.length === 0) return true;
  const arrValue = Array.isArray(value) ? value.map(String) : [String(value)];
  const selectedStrs = selected.map(String);
  const hasMatch = selectedStrs.some(s => arrValue.includes(s));
  return operator === 'in' ? hasMatch : !hasMatch;
}

function applyBooleanFilter(value: unknown, _operator: FilterOperator, filterVal: FilterValue): boolean {
  if (filterVal.boolean === undefined || filterVal.boolean === null) return true;
  return Boolean(value) === filterVal.boolean;
}

function applyCondition(record: Record<string, unknown>, condition: FilterCondition): boolean {
  const { fieldKey, operator, value } = condition;
  const fieldValue = getNestedValue(record, fieldKey);

  // Route by value shape so each field type is unambiguous regardless of shared operator names
  if (value.boolean !== undefined) return applyBooleanFilter(fieldValue, operator, value);
  if (value.multiSelected !== undefined) return applyMultiSelectFilter(fieldValue, operator, value);
  if (value.amountMin !== undefined || value.amountMax !== undefined) return applyAmountFilter(fieldValue, operator, value);
  if (value.dateFrom !== undefined || value.dateTo !== undefined || operator === 'last30Days' || operator === 'before' || operator === 'after') return applyDateFilter(fieldValue, operator, value);
  if (value.number !== undefined) return applyNumberFilter(fieldValue, operator, value);
  if (value.selected !== undefined && value.selected !== '') return applySingleSelectFilter(fieldValue, operator, value);
  if (value.text !== undefined && value.text !== '') return applyTextFilter(fieldValue, operator, value);
  // Number operators with unset value — check operator type to route to correct comparator
  if (['greaterThan', 'lessThan', 'greaterThanOrEqual', 'lessThanOrEqual', 'equals'].includes(operator) && typeof fieldValue === 'number') {
    return applyNumberFilter(fieldValue, operator, value);
  }
  return true;
}

export function applyFilters<T extends Record<string, unknown>>(
  data: T[],
  conditions: FilterCondition[]
): T[] {
  const activeConditions = conditions.filter(c => isConditionComplete(c));
  if (activeConditions.length === 0) return data;

  return data.filter(record =>
    activeConditions.every(condition => applyCondition(record, condition))
  );
}

export function isConditionComplete(condition: FilterCondition): boolean {
  const { value, operator } = condition;
  if (['last30Days'].includes(operator)) return true;
  if (value.text !== undefined && value.text !== '') return true;
  if (value.number !== undefined) return true;
  if (value.dateFrom || value.dateTo) return true;
  if (value.amountMin !== undefined || value.amountMax !== undefined) return true;
  if (value.selected !== undefined && value.selected !== '') return true;
  if (value.multiSelected && value.multiSelected.length > 0) return true;
  if (value.boolean !== undefined) return true;
  return false;
}
