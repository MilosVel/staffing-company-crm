import { ROLE } from '@/shared/constants';
import type { GlobalFilters } from '@/types/';

export const PERMISSIONS_INITIAL_FILTERS: GlobalFilters = {
  page_size: 10,
  page: 1,
  full_name: '',
  role_id: '',
  status: '',
};

export const ROLES_CARD_COLOR_MAP = {
  [ROLE.SUPER_ADMIN]: 'bg-orange-400 dark:bg-orange-900',
  [ROLE.AGENT]: 'bg-blue-400 dark:bg-blue-900',
  [ROLE.INTERN]: 'bg-green-400 dark:bg-green-900',
  [ROLE.SUPERVISOR]: 'bg-violet-400 dark:bg-violet-900',
};
