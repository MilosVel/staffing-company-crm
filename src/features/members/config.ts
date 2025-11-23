import { IS_ADDRESSS_VALIDATION_ENABLED } from '@/shared/constants';
import type { GlobalFilters } from '@/types';

export const MEMBERS_INITIAL_FILTERS: GlobalFilters = {
  page_size: 20,
  page: 1,
  position_id: '',
  name: '',
  status: 'VERIFIED',
  zip: '',
  sort: 'order_by=Name&sort=ASC',
};

export const MEMBERS_SORTING_OPTIONS = [
  {
    value: 'order_by=Name&sort=ASC',
    label: 'Name - Ascending',
  },
  {
    value: 'order_by=Name&sort=DESC',
    label: 'Name - Descending',
  },
  {
    value: 'order_by=Position&sort=ASC',
    label: 'Position - Ascending',
  },
  {
    value: 'order_by=Position&sort=DESC',
    label: 'Position - Descending',
  },
  {
    value: 'order_by=Status&sort=ASC',
    label: 'Status - Ascending',
  },
  {
    value: 'order_by=Status&sort=DESC',
    label: 'Status - Descending',
  },
  {
    value: 'order_by=ZipCode&sort=ASC',
    label: 'ZipCode - Ascending',
  },
  {
    value: 'order_by=ZipCode&sort=DESC',
    label: 'ZipCode - Descending',
  },
];

export const INSTANT_PAYMENT = {
  ALWAYS: 'ALWAYS',
  NEVER: 'NEVER',
  ASK_EVERY_TIME: 'ASK',
} as const;

export const INSTANT_PAYMENT_OPTIONS = [
  { value: INSTANT_PAYMENT.ALWAYS, label: 'Always' },
  { value: INSTANT_PAYMENT.NEVER, label: 'Never' },
  { value: INSTANT_PAYMENT.ASK_EVERY_TIME, label: 'Ask every time' },
] as const;

export function getMemberCountriesOptions() {
  const memberCountriesOptions = [{ value: 'US', label: 'United States' }];

  if (!IS_ADDRESSS_VALIDATION_ENABLED) {
    memberCountriesOptions.push({ value: 'RS', label: 'Serbia' });
  }

  return memberCountriesOptions;
}

export type InstantPayment = (typeof INSTANT_PAYMENT_OPTIONS)[number]['value'];
