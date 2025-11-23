import { useCallback } from 'react';
import {
  type Control,
  type FieldError,
  type FieldErrors,
  type UseFormGetValues,
  type UseFormReset,
  type UseFormSetValue,
} from 'react-hook-form';
import { type GroupBase } from 'react-select';

import { Select } from '@/components/ui/form/select';
import type { AddExistingManagerFormValues } from '@/features/company/components/outlet-details/general/add-existing-manager/form-sections/form-types';
import type { SelectOption } from '@/types';
import { removeLeadingOneFromPhone } from '@/utils/format-phone';

type OutletContactSectionProps = {
  control: Control<AddExistingManagerFormValues>;
  errors: FieldErrors<AddExistingManagerFormValues>;
  managerOutletContact: SelectOption[];
  isLoadingManagerOutlets: boolean;
  hasFullName: boolean;
  reset: UseFormReset<AddExistingManagerFormValues>;
  getValues: UseFormGetValues<AddExistingManagerFormValues>;
  setValue: UseFormSetValue<AddExistingManagerFormValues>;
};

export const OutletContactSection = ({
  control,
  errors,
  managerOutletContact,
  isLoadingManagerOutlets,
  hasFullName,
  reset,
  getValues,
  setValue,
}: OutletContactSectionProps) => {
  const formatOutletContactLabel = useCallback(
    (contact: SelectOption | GroupBase<SelectOption>) => {
      const contactToSelect = contact as SelectOption;

      return (
        <div className="space-x-1">
          <span>{contactToSelect.label}</span>
          <span>-</span>
          <span>{contactToSelect.data?.email}</span>
          <span>-</span>
          <span className="text-muted-foreground">
            {removeLeadingOneFromPhone(contactToSelect.data?.phone || '')}
          </span>
        </div>
      );
    },
    [],
  );

  const handleOutletContactSelect = useCallback(
    (value: string | string[]) => {
      const contactToSelect = value as string;
      const selectedManager = managerOutletContact.find(
        (item) => item.value === contactToSelect,
      );

      if (selectedManager && selectedManager.data) {
        reset({
          ...getValues(),
          email: selectedManager.data.email as string,
          phone_number: removeLeadingOneFromPhone(
            selectedManager.data.phone as string,
          ),
        });
      }
    },
    [getValues, managerOutletContact, reset],
  );

  const handleOutletContactClear = useCallback(() => {
    setValue('phone_number', '');
    setValue('email', '');
  }, [setValue]);

  return (
    <Select
      name="outlet_contact"
      control={control}
      placeholder="Select outlet contact"
      options={managerOutletContact}
      isLoading={isLoadingManagerOutlets}
      label="Outlet contact"
      error={errors.full_name as FieldError}
      className="py-[11px]"
      isDisabled={!hasFullName}
      onClear={handleOutletContactClear}
      onChange={handleOutletContactSelect}
      formatOptionLabel={formatOutletContactLabel}
    />
  );
};
