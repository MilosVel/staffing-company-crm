import { Lock } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form, Input } from '@/components/ui/form';
import { Select } from '@/components/ui/form/select';
import {
  createAgentSchema,
  useCreateAgent,
} from '@/features/general-settings/roles-and-permissions/api/mutations/use-create-agent';
import { useGetRoles } from '@/features/general-settings/roles-and-permissions/api/queries/use-get-roles';
import { ViewPermissions } from '@/features/general-settings/roles-and-permissions/components/roles/view-permissions';
import { useAgentSelectOptions } from '@/features/general-settings/roles-and-permissions/hooks/use-agent-select-options';
import { useDisclosure } from '@/hooks';

type CreateAgentFormProps = {
  triggerButton: React.ReactElement;
};

export function CreateAgentForm({ triggerButton }: CreateAgentFormProps) {
  const { toggle, isOpen } = useDisclosure();

  const { mutate, isPending } = useCreateAgent({
    onSuccess: toggle,
  });
  const { data: rolesList } = useGetRoles();

  const { profileStatusOptions, roleOptions } = useAgentSelectOptions();

  const createAgentForm = (
    <Form
      options={{
        defaultValues: {
          full_name: '',
          status: '',
          role_id: '',
          email: '',
        },
      }}
      onSubmit={({ full_name, status, role_id, email }) => {
        mutate({
          full_name,
          status,
          role_id: +role_id,
          user: {
            email,
          },
        });
      }}
      schema={createAgentSchema}
      className="mt-2"
    >
      {({ register, control, watch, formState: { errors } }) => {
        const role = rolesList?.find((item) => item.id === +watch('role_id'));

        return (
          <>
            <Input
              type="text"
              label="Full name"
              error={errors.full_name}
              registration={register('full_name')}
              placeholder="Enter agent full name"
            />
            <Input
              type="email"
              label="Email Address"
              error={errors.email}
              registration={register('email')}
              placeholder="Enter agent email address"
            />

            <Select
              name="role_id"
              control={control}
              placeholder="Select agent role"
              options={roleOptions}
              label="Role"
              error={errors.role_id}
              className="py-[9px]"
            />

            {role && (
              <ViewPermissions
                role={role}
                triggerButton={
                  <Button
                    variant="outline"
                    className="bg-transparent w-full"
                    icon={<Lock className="size-4" strokeWidth={1} />}
                    disabled={!watch('role_id')}
                  >
                    View {role?.name} permissions
                  </Button>
                }
                lightBackdrop
              />
            )}

            <Select
              name="status"
              control={control}
              placeholder="Select agent profile status"
              options={profileStatusOptions}
              label="Profile status"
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
      title="Create a new agent"
      triggerButton={triggerButton}
      isOpen={isOpen}
      onOpenChange={toggle}
      content={createAgentForm}
      className="max-w-lg"
    />
  );
}
