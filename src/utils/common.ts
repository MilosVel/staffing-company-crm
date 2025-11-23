import { differenceInYears, parseISO } from 'date-fns';

import type { CommonGroupOption, GroupedOption, SelectOption } from '@/types';

export function groupBy<T, K extends keyof T>(items: T[], key: K) {
  const groups = items
    .reduce((acc, item) => {
      const groupKey = String(item[key]);
      if (!acc.has(groupKey)) {
        acc.set(groupKey, { title: groupKey, data: [] });
      }
      acc.get(groupKey)?.data.push(item);
      return acc;
    }, new Map<string, CommonGroupOption<T>>())
    .values();

  return Array.from(groups);
}

export function createSelectGroup<T>(
  items: T[],
  key: keyof T,
  formatItem: (item: T) => SelectOption,
) {
  const groups = items
    .reduce((acc, current) => {
      const groupKey = String(current[key]);

      const { label, value } = formatItem(current);

      if (!acc.has(groupKey)) {
        acc.set(groupKey, {
          label: groupKey,
          options: [],
        });
      }

      acc.get(groupKey)?.options.push({ label, value });

      return acc;
    }, new Map<string, GroupedOption>())
    .values();

  return Array.from(groups);
}

export function createSelectOption<T>(
  items: T[] = [],
  formatItem: (item: T) => SelectOption,
): SelectOption[] {
  return items.map(formatItem);
}

export function convertStringToLowercase(text: string) {
  return text.toLowerCase();
}

export function removeEmptyValuesFromObject(obj: Record<string, unknown>) {
  return Object.fromEntries(Object.entries(obj).filter(([_, v]) => v !== ''));
}

function normalizeUnderscoreString(text: string): string {
  return text.replaceAll('_', ' ').toLowerCase();
}

export function convertUppercaseToCapitalize(text: string) {
  const normalized = normalizeUnderscoreString(text);
  return normalized.charAt(0).toUpperCase() + normalized.slice(1);
}

export function formatUnderscoreStringToCapitalize(text: string) {
  const normalized = normalizeUnderscoreString(text);
  return convertUppercaseToCapitalize(normalized);
}

export function isTruthyValue(value: unknown) {
  if (Array.isArray(value)) {
    return value.length > 0;
  }

  if (typeof value === 'object') {
    return Object.keys(value as Record<string, unknown>).length > 0;
  }

  if (typeof value === 'string') {
    return value.trim().length > 0;
  }

  return !!value;
}

export function isFile(file: File | null) {
  if (!file) {
    throw new Error('Expected a File, but received null');
  }
  return file;
}

export function createNumberRange(start: number, end: number) {
  const result: number[] = [];
  for (let i = start; i <= end; i++) {
    result.push(i);
  }
  return result;
}

export function isUnderAge(birthDate: string, ageToCheck = 18) {
  if (!birthDate) return false;

  const today = new Date();
  const parsedBirthDate = parseISO(birthDate);
  const age = differenceInYears(today, parsedBirthDate);

  return age < ageToCheck;
}

export function generateMinutesWithInterval(
  interval: number = 5,
  minValue: number = 0,
) {
  const startValue = Math.max(0, minValue);
  const values = [];

  for (let i = 0; i * interval + startValue <= 60; i++) {
    const minuteValue = i * interval + startValue;
    values.push({
      value: String(minuteValue),
      label: `${minuteValue} min`,
    });
  }

  return values;
}

export function formatValueWithUnit(
  value: number | undefined,
  unit: string,
  defaultText = 'Not set',
) {
  if (value === undefined || value === null) {
    return defaultText;
  }

  return `${value} ${unit}`;
}

export const pluralize = (
  count: number,
  singular: string,
  plural?: string,
): string => {
  if (count === 1) {
    return singular;
  }
  return plural || `${singular}s`;
};
