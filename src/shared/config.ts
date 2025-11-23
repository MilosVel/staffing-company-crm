import type { GlobalFilters } from '@/types';

export const GENERAL_POSITIONS_INITIAL_FILTERS: GlobalFilters = {
  page_size: 20,
  page: 1,
  name: '',
};

export const MIAMI_BOUNDS = {
  lat: 25.761681,
  lng: -80.191788,
};

export const COMMON_BOOLEAN_OPTIONS = [
  { label: 'Yes', value: 'Yes' },
  { label: 'No', value: 'No' },
];
