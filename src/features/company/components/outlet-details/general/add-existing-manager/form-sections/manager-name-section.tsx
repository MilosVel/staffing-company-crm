import { useCallback } from 'react';
import {
  type Control,
  type FieldError,
  type FieldErrors,
  type UseFormGetValues,
  type UseFormReset,
} from 'react-hook-form';
import { type GroupBase } from 'react-select';

import type { IManager } from '@/api/crm/dto/manager-dto';
import { Avatar } from '@/components/ui/avatar';
import { Select } from '@/components/ui/form/select';
import type { AddExistingManagerFormValues } from '@/features/company/components/outlet-details/general/add-existing-manager/form-sections/form-types';
import type { SelectOption } from '@/types';

type ManagerNameSectionProps = {
  control: Control<AddExistingManagerFormValues>;
  errors: FieldErrors<AddExistingManagerFormValues>;
  onSiteContacts: SelectOption[];
  isLoadingManagersList: boolean;
  setManagerId: (id: string) => void;
  setManagerSystemEmail: (email: string) => void;
  availableManagersList: IManager[];
  reset: UseFormReset<AddExistingManagerFormValues>;
  getValues: UseFormGetValues<AddExistingManagerFormValues>;
};

export const ManagerNameSection = ({
  control,
  errors,
  onSiteContacts,
  isLoadingManagersList,
  setManagerId,
  setManagerSystemEmail,
  availableManagersList,
  reset,
  getValues,
}: ManagerNameSectionProps) => {
  const formatOptionLabel = useCallback(
    (contact: SelectOption | GroupBase<SelectOption>) => {
      const contactToSelect = contact as SelectOption;

      return (
        <div className="flex items-center gap-x-3">
          <Avatar
            photo={contactToSelect.data?.image || ''}
            alt="onsite-contact-photo"
          />
          <div className="space-x-1">
            <span>{contactToSelect.label}</span>
            <span>-</span>
            <span className="text-muted-foreground">
              {contactToSelect.data?.email} - {contactToSelect.data?.phone}
            </span>
          </div>
        </div>
      );
    },
    [],
  );

  const handleManagerSelect = useCallback(
    (value: string | string[]) => {
      const contactToSelect = value as string;
      const selectedManager = availableManagersList.find(
        (item) => item.id === +contactToSelect,
      );

      reset({
        ...getValues(),
        full_name: selectedManager?.full_name,
        title: selectedManager?.title,
      });

      setManagerId(String(selectedManager?.id));
      setManagerSystemEmail(String(selectedManager?.user?.email));
    },
    [
      availableManagersList,
      getValues,
      reset,
      setManagerId,
      setManagerSystemEmail,
    ],
  );

  const handleManagerSelectClear = useCallback(() => {
    reset({
      contact_type: '',
      email: '',
      full_name: '',
      phone_number: '',
      role_id: '',
      title: '',
    });
    setManagerId('');
    setManagerSystemEmail('');
  }, [reset, setManagerId, setManagerSystemEmail]);

  return (
    <Select
      name="full_name"
      control={control}
      placeholder="Select manager"
      options={onSiteContacts}
      isLoading={isLoadingManagersList}
      label="Managers"
      error={errors.full_name as FieldError}
      className="py-[11px]"
      onClear={handleManagerSelectClear}
      onChange={handleManagerSelect}
      formatOptionLabel={formatOptionLabel}
    />
  );
};
