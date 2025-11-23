import { useMemo } from 'react';

import { useGetAgentProfileStatus } from '@/features/general-settings/roles-and-permissions/api/queries/agent/use-get-agent-status';
import { useGetRoles } from '@/features/general-settings/roles-and-permissions/api/queries/use-get-roles';
import {
  convertUppercaseToCapitalize,
  createSelectOption,
} from '@/utils/common';

export function useAgentSelectOptions() {
  const { data: rolesList } = useGetRoles();
  const { data: agentProfileStatus } = useGetAgentProfileStatus();

  const roleOptions = useMemo(() => {
    return createSelectOption(rolesList, (role) => ({
      label: role.name,
      value: String(role.id),
    }));
  }, [rolesList]);

  const profileStatusOptions = useMemo(() => {
    return createSelectOption(agentProfileStatus, (status) => ({
      label: convertUppercaseToCapitalize(status.name),
      value: status.id,
    }));
  }, [agentProfileStatus]);

  return {
    roleOptions,
    profileStatusOptions,
  };
}
