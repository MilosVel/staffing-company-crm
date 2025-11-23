import { useCallback } from 'react';
import {
  type FieldErrors,
  type UseFormRegister,
  type UseFormSetValue,
} from 'react-hook-form';

import { Input } from '@/components/ui/form';
import { formatPhoneNumber } from '@/utils/format-phone';

import type { AddExistingManagerFormValues } from './form-types';

type ManagerContactInfoSectionProps = {
  register: UseFormRegister<AddExistingManagerFormValues>;
  errors: FieldErrors<AddExistingManagerFormValues>;
  setValue: UseFormSetValue<AddExistingManagerFormValues>;
};

export const ManagerContactInfoSection = ({
  register,
  errors,
  setValue,
}: ManagerContactInfoSectionProps) => {
  const handlePhoneNumberChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const formattedValue = formatPhoneNumber(event.target.value);
      setValue('phone_number', formattedValue, {
        shouldValidate: true,
        shouldDirty: true,
      });
    },
    [setValue],
  );

  return (
    <>
      <Input
        type="email"
        label="Outlet manager email address"
        error={errors.email}
        registration={register('email')}
        placeholder="Enter outlet manager email address"
      />

      <Input
        type="text"
        label="Outlet manager phone number"
        error={errors.phone_number}
        registration={register('phone_number')}
        placeholder="(000) 000-0000"
        onChange={handlePhoneNumberChange}
      />
    </>
  );
};
