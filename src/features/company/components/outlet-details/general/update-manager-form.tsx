import type { IOutletManager } from '@/api/crm/dto/manager-dto';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form, Input } from '@/components/ui/form';
import { Select } from '@/components/ui/form/select';
import {
  updateManagerSchema,
  useUpdateManager,
} from '@/features/company/api/mutations/manager/use-update-manager';
import { useManagerSelectOptions } from '@/features/company/hooks';
import { useDisclosure } from '@/hooks';
import {
  formatPhoneNumber,
  removeLeadingOneFromPhone,
  sanitizePhoneInput,
} from '@/utils/format-phone';

type UpdateManagerFormProps = {
  triggerButton: React.ReactElement;
  outletManager: IOutletManager;
};

export function UpdateManagerForm({
  triggerButton,
  outletManager,
}: UpdateManagerFormProps) {
  const { toggle, isOpen } = useDisclosure();

  const { mutate, isPending } = useUpdateManager({
    onSuccess: toggle,
  });

  const { managerStatuses } = useManagerSelectOptions();

  const updateManagerForm = (
    <Form
      options={{
        defaultValues: {
          full_name: outletManager.manager.full_name,
          title: outletManager.manager.title,
          manager_phone_number: removeLeadingOneFromPhone(
            outletManager.manager.phone_number,
          ),
          status: String(outletManager.manager.status),
        },
      }}
      onSubmit={({ full_name, title, manager_phone_number, status }) => {
        mutate({
          payload: {
            id: null,
            full_name,
            status: +status,
            title,
            phone_number: sanitizePhoneInput(manager_phone_number),
          },
          managerId: outletManager.manager.id,
        });
      }}
      schema={updateManagerSchema}
      className="mt-2"
    >
      {({ register, control, setValue, formState: { errors, isDirty } }) => {
        const isSubmitButtonDisabled = isPending || !isDirty;

        const handlePhoneNumberChange = (
          event: React.ChangeEvent<HTMLInputElement>,
        ) => {
          const formattedValue = formatPhoneNumber(event.target.value);
          setValue('manager_phone_number', formattedValue, {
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

            <Input
              type="text"
              label="Outlet manager title"
              error={errors.title}
              registration={register('title')}
              placeholder="Enter outlet manager title"
            />

            <Input
              type="text"
              label="Outlet manager phone number"
              error={errors.manager_phone_number}
              registration={register('manager_phone_number')}
              placeholder="(000) 000-0000"
              onChange={handlePhoneNumberChange}
            />

            <Select
              name="status"
              control={control}
              placeholder="Manager status"
              options={managerStatuses}
              label="Outlet Manager status"
              error={errors.status}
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
              <Button
                isLoading={isPending}
                disabled={isSubmitButtonDisabled}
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
      title="Edit manager"
      triggerButton={triggerButton}
      isOpen={isOpen}
      onOpenChange={toggle}
      content={updateManagerForm}
      className="max-w-lg"
    />
  );
}
