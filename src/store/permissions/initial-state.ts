import type { IPermission } from '@/api/agent/dto/auth-dto';
import type { initializePermissionMode } from '@/store/permissions/utils';

export type PermissionMode = ReturnType<typeof initializePermissionMode>;
export type PermissionType = keyof PermissionMode;

export type PermissionsGroups = {
  admin: {
    position_management: PermissionMode;
    shift_settings: PermissionMode;
    roles: PermissionMode;
    agent: PermissionMode;
    agent_permissions: PermissionMode;
    agent_manage_accounts: PermissionMode;
  };
  client: {
    company_profile: PermissionMode;
    outlet: PermissionMode;
    manager: PermissionMode;
    outlet_position: PermissionMode;
    outlet_special_dates: PermissionMode;
    client_request: PermissionMode;
  };
  client_member: {
    outlet_position_assignment: PermissionMode;
  };
  member: {
    member_profile: PermissionMode;
    member_position: PermissionMode;
    block_member: PermissionMode;
    unblock_member: PermissionMode;
    instant_payment: PermissionMode;
    verify: PermissionMode;
  };
  member_shift: {
    special_prices: PermissionMode;
  };
  shift: {
    assign_member: PermissionMode;
    unassign_member: PermissionMode;
    cancel_shift: PermissionMode;
    delete_shift: PermissionMode;
    single_special_price: PermissionMode;
    update_type: PermissionMode;
    index: PermissionMode;
    available_members: PermissionMode;
    no_rate: PermissionMode;
    no_charge: PermissionMode;
    no_minimum_roundup_rate: PermissionMode;
    no_minimum_roundup_charge: PermissionMode;
    complete: PermissionMode;
  };
  utils: {
    location: PermissionMode;
  };
  statistics: {
    shifts_by_status: PermissionMode;
  };
  accounting: {
    instant: PermissionMode;
    invoice: PermissionMode;
    payroll: PermissionMode;
  };
};

export type PermissionGroupName = keyof PermissionsGroups;
export type PermissionsPolicies = {
  [K in PermissionGroupName]: keyof PermissionsGroups[K];
}[PermissionGroupName];

export type PermissionGroupsOutput = {
  [K in PermissionGroupName]: {
    [N in PermissionsPolicies]: PermissionMode;
  };
};

export type SidebarPolicies = {
  generalSettingsPolicy: boolean;
  clientPolicy: boolean;
  membersPolicy: boolean;
  shiftsPolicy: boolean;
  statisticsPolicy: boolean;
  financePolicy: boolean;
};

type PermissionsStoreData = {
  permissions: PermissionsGroups;
  sidebar_policies: SidebarPolicies;
};

type PermissionsStoreActions = {
  actions: {
    mapPermissionsToGroup: (permissions: IPermission[]) => void;
    clearPermissionsStore: VoidFunction;
  };
};

export type PermissionsStore = PermissionsStoreData & PermissionsStoreActions;

export const PERMISSIONS_STORE_INITIAL_STATE: PermissionsStoreData = {
  permissions: {} as PermissionsGroups,
  sidebar_policies: {
    generalSettingsPolicy: false,
    clientPolicy: false,
    membersPolicy: false,
    shiftsPolicy: false,
    statisticsPolicy: false,
    financePolicy: false,
  },
};
