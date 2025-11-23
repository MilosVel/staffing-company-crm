import {
  Calendar,
  ChartArea,
  FileChartColumn,
  Landmark,
  type LucideIcon,
  Settings,
  Users,
} from 'lucide-react';

import { appRoutes } from '@/app/config/app-routes';
import type { SidebarPolicies } from '@/store/permissions/initial-state';

type AppLinkGroup = 'Overview';

export type AppLinkItem = {
  name: string;
  path: string;
  icon: LucideIcon;
  group: AppLinkGroup;
  checkPolicy: (policies: SidebarPolicies) => boolean;
};

export const initialSidebarLinks: AppLinkItem[] = [
  {
    name: 'General settings',
    icon: Settings,
    path: appRoutes.main.generalSettings,
    group: 'Overview',
    checkPolicy: (policies: SidebarPolicies) => policies.generalSettingsPolicy,
  },
  {
    name: 'Company',
    icon: Landmark,
    path: appRoutes.main.company.list,
    group: 'Overview',
    checkPolicy: (policies: SidebarPolicies) => policies.clientPolicy,
  },
  {
    name: 'Members',
    icon: Users,
    path: appRoutes.main.members.list,
    group: 'Overview',
    checkPolicy: (policies: SidebarPolicies) => policies.membersPolicy,
  },
  {
    name: 'Shifts',
    icon: Calendar,
    path: appRoutes.main.shifts.list,
    group: 'Overview',
    checkPolicy: (policies: SidebarPolicies) => policies.shiftsPolicy,
  },
  {
    name: 'Statistic',
    icon: ChartArea,
    path: appRoutes.main.statistic,
    group: 'Overview',
    checkPolicy: (policies: SidebarPolicies) => policies.statisticsPolicy,
  },
  {
    name: 'Finance',
    icon: FileChartColumn,
    path: appRoutes.main.finance.accounting,
    group: 'Overview',
    checkPolicy: (policies: SidebarPolicies) => policies.financePolicy,
  },
];
