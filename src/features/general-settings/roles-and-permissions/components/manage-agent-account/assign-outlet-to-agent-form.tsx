import { zodResolver } from '@hookform/resolvers/zod';
import { useMemo } from 'react';
import { useForm, type FieldError } from 'react-hook-form';
import { z } from 'zod';

import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/form/select';
import { formatOutletAddress } from '@/features/company/utils';
import { useAssignOutletToAgent } from '@/features/general-settings/roles-and-permissions/api/mutations/manage-agent-account/use-assign-outlet-to-agent';
import { useGetAvailableOutletsForAgent } from '@/features/general-settings/roles-and-permissions/api/queries/agent/manage-agent-account/use-get-available-outlets-for-agent';
import type { SelectOption } from '@/types';
import { createSelectOption } from '@/utils/common';

const assignOutletToAgentSchema = z.object({
  outletId: z.string(),
});

type AssignOutletToAgentFormSchema = z.infer<typeof assignOutletToAgentSchema>;

type AssignOutletToAgentFormProps = {
  agentId: number;
};

export function AssignOutletToAgentForm({
  agentId,
}: AssignOutletToAgentFormProps) {
  const { data: outletList, isLoading: isLoadingAgentOutlets } =
    useGetAvailableOutletsForAgent(agentId);

  const availableOutletsSelectOptions = useMemo(() => {
    return createSelectOption(outletList, (outlet) => ({
      label: outlet.name,
      value: String(outlet.id),
      data: {
        type: outlet.type,
        address: formatOutletAddress({
          street_number: outlet.street_number,
          street: outlet.street,
          city: outlet.city,
          state: outlet.state,
          country: outlet.country,
          zip: outlet.zip,
        }),
      },
    }));
  }, [outletList]);

  const {
    handleSubmit,
    control,
    setValue,
    formState: { errors, isDirty },
  } = useForm<AssignOutletToAgentFormSchema>({
    defaultValues: {
      outletId: '',
    },
    resolver: zodResolver(assignOutletToAgentSchema),
  });

  const { mutate: handleAddOutletToAgent, isPending: isAddingOutletToAgent } =
    useAssignOutletToAgent();

  const handleFormSubmit = (values: AssignOutletToAgentFormSchema) => {
    handleAddOutletToAgent(
      {
        agent_id: agentId,
        outlet_id: Number(values.outletId),
      },
      {
        onSuccess: () => {
          setValue('outletId', '', { shouldDirty: true });
        },
      },
    );
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <div className="grid md:grid-cols-8 items-center gap-x-2">
        <div className="md:col-span-6">
          <Select
            label="Select outlet"
            name="outletId"
            error={errors.outletId as FieldError}
            control={control}
            placeholder="Select outlet"
            options={availableOutletsSelectOptions}
            isLoading={isLoadingAgentOutlets}
            onChange={(value) => {
              setValue('outletId', value as string);
            }}
            onClear={() => setValue('outletId', '')}
            className="py-[10px]"
            maxMenuHeight={160}
            isDisabled={isAddingOutletToAgent}
            formatOptionLabel={(outlet) => {
              const outletToSelect = outlet as SelectOption;

              return (
                <div className="flex items-center gap-x-3">
                  <Avatar
                    photo={outletToSelect.data?.image || ''}
                    alt="outlet-logo"
                    placeholderFallback="company"
                  />
                  <div>
                    <p>
                      <span className="font-lexend">
                        {outletToSelect.label}{' '}
                      </span>
                      <span className="text-muted-foreground dark:text-muted-foreground">
                        {`(${outletToSelect.data?.type})`}
                      </span>
                    </p>
                    <p>{outletToSelect.data?.address}</p>
                  </div>
                </div>
              );
            }}
          />
        </div>

        <div className="mt-2 md:mt-6 md:col-span-2">
          <Button
            type="submit"
            disabled={!isDirty || isAddingOutletToAgent}
            className="w-full"
            isLoading={isAddingOutletToAgent}
          >
            Add Outlet
          </Button>
        </div>
      </div>
    </form>
  );
}
