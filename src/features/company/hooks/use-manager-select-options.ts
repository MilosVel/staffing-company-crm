import { useMemo } from 'react';

import { useGetManagerContactTypes } from '@/features/company/api/queries/manager/use-get-manager-contact-types';
import { useGetManagerRoles } from '@/features/company/api/queries/manager/use-get-manager-roles';
import { useGetManagerStatuses } from '@/features/company/api/queries/manager/use-get-manager-statuses';
import {
  convertUppercaseToCapitalize,
  createSelectOption,
} from '@/utils/common';

export function useManagerSelectOptions() {
  const { data: managerContactTypesList } = useGetManagerContactTypes();
  const { data: managerRolesList } = useGetManagerRoles();
  const { data: managerStatusesList } = useGetManagerStatuses();

  const managerContactTypes = useMemo(() => {
    return createSelectOption(managerContactTypesList, (type) => ({
      label: convertUppercaseToCapitalize(type.name),
      value: String(type.value),
    }));
  }, [managerContactTypesList]);

  const managerRoles = useMemo(() => {
    return createSelectOption(managerRolesList, (type) => ({
      label: convertUppercaseToCapitalize(type.name),
      value: String(type.id),
    }));
  }, [managerRolesList]);

  const managerStatuses = useMemo(() => {
    return createSelectOption(managerStatusesList, (type) => ({
      label: convertUppercaseToCapitalize(type.name),
      value: String(type.value),
    }));
  }, [managerStatusesList]);

  return {
    managerContactTypes,
    managerRoles,
    managerStatuses,
  };
}
