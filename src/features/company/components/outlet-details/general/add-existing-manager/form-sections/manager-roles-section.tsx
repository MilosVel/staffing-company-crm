import { type Control, type FieldErrors } from 'react-hook-form';

import { Select } from '@/components/ui/form/select';
import type { SelectOption } from '@/types';

import type { AddExistingManagerFormValues } from './form-types';

type ManagerRolesSectionProps = {
  control: Control<AddExistingManagerFormValues>;
  errors: FieldErrors<AddExistingManagerFormValues>;
  managerContactTypes: SelectOption[];
  managerRoles: SelectOption[];
};

export const ManagerRolesSection = ({
  control,
  errors,
  managerContactTypes,
  managerRoles,
}: ManagerRolesSectionProps) => {
  return (
    <>
      <Select
        name="contact_type"
        control={control}
        placeholder="Contact type"
        options={managerContactTypes}
        label="Outlet manager contact type"
        error={errors.contact_type}
        className="py-[9px]"
      />

      <Select
        name="role_id"
        control={control}
        placeholder="Manager role"
        options={managerRoles}
        label="Outlet Manager role"
        error={errors.role_id}
        className="py-[9px]"
      />
    </>
  );
};
