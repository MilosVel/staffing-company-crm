import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { useShallow } from 'zustand/shallow';

import type { IPermission } from '@/api/agent/dto/auth-dto';
import { STORE_KEYS } from '@/shared/constants';
import type {
  PermissionGroupName,
  PermissionGroupsOutput,
  PermissionMode,
  PermissionType,
  PermissionsPolicies,
  PermissionsStore,
} from '@/store/permissions/initial-state';
import { PERMISSIONS_STORE_INITIAL_STATE } from '@/store/permissions/initial-state';
import { initializePermissionMode } from '@/store/permissions/utils';
import { convertStringToLowercase } from '@/utils/common';

const usePermissionsStore = create<PermissionsStore>()(
  devtools(
    persist(
      (set) => ({
        ...PERMISSIONS_STORE_INITIAL_STATE,
        actions: {
          mapPermissionsToGroup: (permissions: IPermission[]) => {
            set(() => {
              const newPermissions = permissions.reduce(
                (acc, { group, permission, modes }) => {
                  const permissionGroupName =
                    group.toLowerCase() as PermissionGroupName;
                  const permissionModeArray = modes.map(
                    convertStringToLowercase,
                  ) as PermissionType[];

                  if (!acc[permissionGroupName]) {
                    acc[permissionGroupName] = {} as Record<
                      PermissionsPolicies,
                      PermissionMode
                    >;
                  }

                  const permissionModes = acc[permissionGroupName] as Record<
                    string,
                    PermissionMode
                  >;

                  if (!permissionModes[permission]) {
                    permissionModes[permission] = initializePermissionMode();
                  }

                  permissionModeArray.forEach((modeType) => {
                    permissionModes[permission][modeType] = true;
                  });

                  return acc;
                },
                {} as PermissionGroupsOutput,
              );

              return {
                permissions: newPermissions,
                sidebar_policies: {
                  generalSettingsPolicy:
                    newPermissions.admin?.position_management?.read ||
                    newPermissions.admin?.shift_settings?.read ||
                    newPermissions.admin?.roles?.read ||
                    newPermissions.admin?.agent?.read,
                  clientPolicy: newPermissions?.client?.outlet?.read,
                  membersPolicy: newPermissions?.member?.member_profile?.read,
                  shiftsPolicy: newPermissions?.shift?.index?.read,
                  statisticsPolicy:
                    newPermissions?.statistics?.shifts_by_status?.read,
                  financePolicy:
                    newPermissions?.accounting?.invoice?.read ||
                    newPermissions?.accounting?.instant?.read ||
                    newPermissions?.accounting?.payroll?.read,
                },
              };
            });
          },
          clearPermissionsStore: () => {
            set(PERMISSIONS_STORE_INITIAL_STATE);
          },
        },
      }),
      {
        name: STORE_KEYS.PERMISSIONS,
        partialize: ({ actions, ...rest }) => rest,
      },
    ),
  ),
);

export const mapPermissionsToGroup = (permissions: IPermission[]) =>
  usePermissionsStore.getState().actions.mapPermissionsToGroup(permissions);

export const clearPermissionsStore = () =>
  usePermissionsStore.getState().actions.clearPermissionsStore();

export function usePermissionsData() {
  return usePermissionsStore(
    useShallow((state) => ({
      permissions: state.permissions,
      sidebar_policies: state.sidebar_policies,
    })),
  );
}

export function usePermissionsActions() {
  return usePermissionsStore((state) => state.actions);
}
