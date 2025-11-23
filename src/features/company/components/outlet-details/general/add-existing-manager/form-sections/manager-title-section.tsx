import { type FieldErrors, type UseFormRegister } from 'react-hook-form';

import { Input } from '@/components/ui/form';
import type { AddExistingManagerFormValues } from '@/features/company/components/outlet-details/general/add-existing-manager/form-sections/form-types';

type ManagerTitleSectionProps = {
  register: UseFormRegister<AddExistingManagerFormValues>;
  errors: FieldErrors<AddExistingManagerFormValues>;
};

export const ManagerTitleSection = ({
  register,
  errors,
}: ManagerTitleSectionProps) => {
  return (
    <Input
      type="text"
      label="Outlet manager title"
      error={errors.title}
      registration={register('title')}
      placeholder="Enter outlet manager title"
    />
  );
};
