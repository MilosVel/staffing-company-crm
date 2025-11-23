import { Lock } from 'lucide-react';

import type { IAgent } from '@/api/agent/dto/agent-dto';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form, Input } from '@/components/ui/form';
import { Select } from '@/components/ui/form/select';
import {
  updateAgentSchema,
  useUpdateAgent,
} from '@/features/general-settings/roles-and-permissions/api/mutations/use-update-agent';
import { useGetRoles } from '@/features/general-settings/roles-and-permissions/api/queries/use-get-roles';
import { ViewPermissions } from '@/features/general-settings/roles-and-permissions/components/roles/view-permissions';
import { useAgentSelectOptions } from '@/features/general-settings/roles-and-permissions/hooks/use-agent-select-options';
import { useDisclosure } from '@/hooks';

type UpdateAgentFormProps = {
  triggerButton: React.ReactElement;
  agent: IAgent;
};

export function UpdateAgentForm({
  triggerButton,
  agent,
}: UpdateAgentFormProps) {
  const { toggle, isOpen } = useDisclosure();

  const { mutate, isPending } = useUpdateAgent({
    onSuccess: toggle,
  });
  const { data: rolesList } = useGetRoles();

  const { profileStatusOptions, roleOptions } = useAgentSelectOptions();

  const updateAgentForm = (
    <Form
      options={{
        defaultValues: {
          full_name: agent.full_name,
          status: agent.status,
          role_id: String(agent.role.id),
        },
      }}
      onSubmit={({ full_name, status, role_id }) => {
        mutate({
          payload: {
            full_name,
            status,
            role_id: +role_id,
          },
          agentId: agent.id,
        });
      }}
      schema={updateAgentSchema}
      className="mt-2"
    >
      {({ register, control, watch, formState: { errors, isDirty } }) => {
        const role = rolesList?.find((item) => item.id === +watch('role_id'));

        const isSubmitButtonDisabled = isPending || !isDirty;

        return (
          <>
            <Input
              type="text"
              label="Full name"
              error={errors.full_name}
              registration={register('full_name')}
              placeholder="Enter agent full name"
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
                    View {role.name} permissions
                  </Button>
                }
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
      title="Update agent"
      triggerButton={triggerButton}
      isOpen={isOpen}
      onOpenChange={toggle}
      content={updateAgentForm}
      className="max-w-lg"
    />
  );
}
