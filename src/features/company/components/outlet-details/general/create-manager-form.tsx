import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form, Input } from '@/components/ui/form';
import { Select } from '@/components/ui/form/select';
import { UploadInput } from '@/components/ui/form/upload-input';
import {
  createManagerSchema,
  useCreateManager,
} from '@/features/company/api/mutations/manager/use-create-manager';
import { useManagerSelectOptions } from '@/features/company/hooks';
import { useDisclosure } from '@/hooks';
import { isFile } from '@/utils/common';
import { formatPhoneNumber, sanitizePhoneInput } from '@/utils/format-phone';

type CreateManagerFormProps = {
  triggerButton: React.ReactElement;
  outletId: number;
};

export function CreateManagerForm({
  triggerButton,
  outletId,
}: CreateManagerFormProps) {
  const [percentageUploaded, setPercentageUploaded] = useState(0);

  const { toggle, isOpen } = useDisclosure();

  const { mutate, isPending } = useCreateManager({
    onSuccess: () => {
      setPercentageUploaded(0);
      toggle();
    },
  });

  const { managerContactTypes, managerRoles } = useManagerSelectOptions();

  const createManagerForm = (
    <Form
      options={{
        defaultValues: {
          full_name: '',
          contact_type: '',
          role_id: '',
          title: '',
          phone_number: '',
          email: '',
          manager_photo: null,
        },
      }}
      onSubmit={async ({
        full_name,
        contact_type,
        role_id,
        title,
        phone_number,
        email,
        manager_photo,
      }) => {
        const managerPhoto = isFile(manager_photo);

        mutate({
          payload: {
            full_name,
            contact_type,
            role_id: +role_id,
            title,
            phone_number: sanitizePhoneInput(phone_number),
            email,
            outlet_id: outletId,
            update_user_email: false,
            manager_email: email,
          },
          managerPhoto,
          onUploadProgress: setPercentageUploaded,
        });
      }}
      schema={createManagerSchema}
      className="mt-2"
    >
      {({ register, control, setValue, formState: { errors } }) => {
        const handlePhoneNumberChange = (
          event: React.ChangeEvent<HTMLInputElement>,
        ) => {
          const formattedValue = formatPhoneNumber(event.target.value);
          setValue('phone_number', formattedValue, {
            shouldValidate: true,
            shouldDirty: true,
          });
        };

        return (
          <>
            <Input
              type="text"
              label="Outlet manager name"
              error={errors.full_name}
              registration={register('full_name')}
              placeholder="Enter outlet manager name"
            />

            <UploadInput
              control={control}
              accept="image/jpg, image/jpeg, image/png"
              name="manager_photo"
              label="Manager photo"
              error={errors.manager_photo}
              percentageUploaded={percentageUploaded}
            />

            <Input
              type="text"
              label="Outlet manager title"
              error={errors.title}
              registration={register('title')}
              placeholder="Enter outlet manager title"
            />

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

            <div className="flex gap-x-4 justify-end">
              <Button
                variant="outline"
                disabled={isPending}
                type="button"
                onClick={toggle}
              >
                Cancel
              </Button>
              <Button isLoading={isPending} disabled={isPending} type="submit">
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
      title="Create manager"
      triggerButton={triggerButton}
      isOpen={isOpen}
      onOpenChange={toggle}
      content={createManagerForm}
      className="max-w-lg"
    />
  );
}
