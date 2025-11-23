import { useCallback, useMemo, useState } from 'react';

import type { IManager } from '@/api/crm/dto/manager-dto';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form } from '@/components/ui/form';
import {
  addExistingManagerSchema,
  useAddExistingManager,
} from '@/features/company/api/mutations/manager/use-add-existing-manager';
import { useGetManagerOutlets } from '@/features/company/api/queries/manager/use-get-manager-outlets';
import type { AddExistingManagerFormValues } from '@/features/company/components/outlet-details/general/add-existing-manager/form-sections/form-types';
import { ManagerContactInfoSection } from '@/features/company/components/outlet-details/general/add-existing-manager/form-sections/manager-contact-info-section';
import { ManagerNameSection } from '@/features/company/components/outlet-details/general/add-existing-manager/form-sections/manager-name-section';
import { ManagerRolesSection } from '@/features/company/components/outlet-details/general/add-existing-manager/form-sections/manager-roles-section';
import { ManagerTitleSection } from '@/features/company/components/outlet-details/general/add-existing-manager/form-sections/manager-title-section';
import { OutletContactSection } from '@/features/company/components/outlet-details/general/add-existing-manager/form-sections/outlet-contact-section';
import { useManagerSelectOptions } from '@/features/company/hooks';
import { useDisclosure } from '@/hooks';
import { createSelectOption } from '@/utils/common';
import {
  removeLeadingOneFromPhone,
  sanitizePhoneInput,
} from '@/utils/format-phone';

type AddExistingManagerFormProps = {
  triggerButton: React.ReactElement;
  outletId: number;
  availableManagersList: IManager[];
  isLoadingManagersList: boolean;
};

export function AddExistingManagerForm({
  triggerButton,
  outletId,
  availableManagersList,
  isLoadingManagersList,
}: AddExistingManagerFormProps) {
  const [managerId, setManagerId] = useState('');
  const [managerSystemEmail, setManagerSystemEmail] = useState('');

  const existingManagerModal = useDisclosure();
  const changeSystemEmailModal = useDisclosure();

  const handleCloseModals = useCallback(() => {
    changeSystemEmailModal.close();
    existingManagerModal.close();
  }, [changeSystemEmailModal, existingManagerModal]);

  const { mutate, isPending } = useAddExistingManager({
    onSuccess: handleCloseModals,
  });

  const { data: managerOutletsList, isLoading: isLoadingManagerOutlets } =
    useGetManagerOutlets({
      managerId: +managerId,
    });

  const { managerContactTypes, managerRoles } = useManagerSelectOptions();

  const managerOutletContact = useMemo(
    () =>
      createSelectOption(managerOutletsList, (item) => ({
        label: item.outlet.name,
        value: String(item.manager_id),
        data: {
          phone: item.phone_number,
          email: item.email,
        },
      })),
    [managerOutletsList],
  );

  const onSiteContacts = useMemo(
    () =>
      createSelectOption(availableManagersList, (contact) => ({
        label: contact.full_name,
        value: String(contact.id),
        data: {
          image: contact.photo_url as unknown as string,
          phone: removeLeadingOneFromPhone(contact.phone_number),
          email: contact.user.email,
        },
      })),
    [availableManagersList],
  );

  const handleAddExistingManager = useCallback(
    (data: AddExistingManagerFormValues, updateUserEmail = false) => {
      mutate({
        payload: {
          full_name: data.full_name,
          contact_type: data.contact_type,
          role_id: +data.role_id,
          title: data.title,
          phone_number: sanitizePhoneInput(data.phone_number),
          email: managerSystemEmail,
          outlet_id: outletId,
          manager_email: data.email,
          update_user_email: updateUserEmail,
        },
      });
    },
    [mutate, managerSystemEmail, outletId],
  );

  const handleFormSubmit = useCallback(
    (data: AddExistingManagerFormValues) => {
      if (data.email !== managerSystemEmail) {
        changeSystemEmailModal.open();
      } else {
        handleAddExistingManager(data);
      }
    },
    [changeSystemEmailModal, handleAddExistingManager, managerSystemEmail],
  );

  const handleCancelClick = useCallback(() => {
    existingManagerModal.close();
  }, [existingManagerModal]);

  const handleConfirmEmailChange = useCallback(
    (formValues: AddExistingManagerFormValues, updateUserEmail: boolean) => {
      handleAddExistingManager(formValues, updateUserEmail);
    },
    [handleAddExistingManager],
  );

  const addExistingManagerForm = (
    <Form
      options={{
        defaultValues: {
          full_name: '',
          contact_type: '',
          role_id: '',
          title: '',
          phone_number: '',
          email: '',
        },
      }}
      onSubmit={handleFormSubmit}
      schema={addExistingManagerSchema}
      className="mt-2"
    >
      {(form) => {
        const formValues = form.watch();

        return (
          <>
            <ManagerNameSection
              control={form.control}
              errors={form.formState.errors}
              onSiteContacts={onSiteContacts}
              isLoadingManagersList={isLoadingManagersList}
              setManagerId={setManagerId}
              setManagerSystemEmail={setManagerSystemEmail}
              availableManagersList={availableManagersList}
              reset={form.reset}
              getValues={form.getValues}
            />

            <ManagerTitleSection
              register={form.register}
              errors={form.formState.errors}
            />

            <OutletContactSection
              control={form.control}
              errors={form.formState.errors}
              managerOutletContact={managerOutletContact}
              isLoadingManagerOutlets={isLoadingManagerOutlets}
              hasFullName={!!formValues.full_name}
              reset={form.reset}
              getValues={form.getValues}
              setValue={form.setValue}
            />

            <ManagerContactInfoSection
              register={form.register}
              errors={form.formState.errors}
              setValue={form.setValue}
            />

            <ManagerRolesSection
              control={form.control}
              errors={form.formState.errors}
              managerContactTypes={managerContactTypes}
              managerRoles={managerRoles}
            />

            <CommonDialog
              isOpen={changeSystemEmailModal.isOpen}
              onOpenChange={changeSystemEmailModal.toggle}
              title="Change login email"
              lightBackdrop
              content={
                <div>
                  <p>
                    Do You want to change manager account login email from{' '}
                    <span className="font-semibold">{managerSystemEmail}</span>{' '}
                    to{' '}
                    <span className="font-semibold">{formValues.email}?</span>
                  </p>
                  <div className="flex items-center justify-end gap-x-3 mt-4">
                    <Button
                      isLoading={isPending}
                      disabled={isPending}
                      type="button"
                      variant="default"
                      onClick={() => handleConfirmEmailChange(formValues, true)}
                    >
                      Yes
                    </Button>
                    <Button
                      isLoading={isPending}
                      disabled={isPending}
                      type="button"
                      variant="outline"
                      onClick={() =>
                        handleConfirmEmailChange(formValues, false)
                      }
                    >
                      No
                    </Button>
                  </div>
                </div>
              }
            />

            <div className="flex gap-x-4 justify-end">
              <Button
                variant="outline"
                disabled={isPending}
                type="button"
                onClick={handleCancelClick}
              >
                Cancel
              </Button>
              <Button
                isLoading={isPending && !changeSystemEmailModal.isOpen}
                disabled={isPending}
                type="submit"
              >
                Save
              </Button>
            </div>
          </>
        );
      }}
    </Form>
  );

  return (
    <CommonDialog
      title="Add existing manager"
      triggerButton={triggerButton}
      isOpen={existingManagerModal.isOpen}
      onOpenChange={existingManagerModal.toggle}
      content={addExistingManagerForm}
      className="max-w-lg"
    />
  );
}
