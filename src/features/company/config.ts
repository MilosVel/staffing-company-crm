import { BREAK_TYPE } from '@/shared/constants';
import type { GlobalFilters } from '@/types';
import { generateMinutesWithInterval } from '@/utils/common';
import {
  generateHoursOptions,
  generateMinutesOptions,
} from '@/utils/format-time';

const MIN_BREAK_DURATION = 5;
export const DEFAULT_BREAK_DURATION_IN_MINUTES = 30;
export const BREAK_APPLIED_AFTER_MINUTES = 480;

export const BREAK_DURATION_OPTIONS = generateMinutesWithInterval(
  5,
  MIN_BREAK_DURATION,
);
export const HOURS_OPTIONS = generateHoursOptions(0);
export const MINUTES_OPTIONS = generateMinutesOptions(5);

export const OUTLET_INITIAL_FILTERS: GlobalFilters = {
  page_size: 10,
  page: 1,
  business_type: '',
  name: '',
  outlet_status: '',
};

export const OUTLET_POSITIONS_INITIAL_FILTERS: GlobalFilters = {
  page_size: 20,
  page: 1,
  name: '',
};

export const addressPartsMap: { [key: string]: string } = {
  route: 'Street',
  street_number: 'Street Number',
  postal_code: 'Zip Code',
};

export const BREAK_TYPE_OPTIONS = [
  { label: 'Fixed Break', value: BREAK_TYPE.FIXED },
  { label: 'Measured Break', value: BREAK_TYPE.MEASURED },
  { label: 'No Break', value: BREAK_TYPE.NO_BREAK },
];
