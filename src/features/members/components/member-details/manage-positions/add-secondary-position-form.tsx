import { zodResolver } from '@hookform/resolvers/zod';
import { useMemo } from 'react';
import { useForm, type FieldError } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/form/select';
import { useAddPositionToMember } from '@/features/members/api/mutations/profile/use-add-position-to-member';
import { useGetMemberAvailablePositions } from '@/features/members/api/queries/profile/use-get-member-available-positions';
import {
  convertUppercaseToCapitalize,
  createSelectOption,
} from '@/utils/common';

const addSecondaryPositionSchema = z.object({
  positionId: z.string(),
});

type AddSecondaryPositionFormSchema = z.infer<
  typeof addSecondaryPositionSchema
>;

type AddSecondaryPositionFormProps = {
  memberId: number;
};

export function AddSecondaryPositionForm({
  memberId,
}: AddSecondaryPositionFormProps) {
  const {
    handleSubmit,
    control,
    setValue,
    formState: { errors, isDirty },
  } = useForm<AddSecondaryPositionFormSchema>({
    defaultValues: {
      positionId: '',
    },
    resolver: zodResolver(addSecondaryPositionSchema),
  });

  const { data: memberPositionsList, isLoading: isLoadingMemberPositions } =
    useGetMemberAvailablePositions({
      memberId,
    });

  const {
    mutate: handleAddPositionToMember,
    isPending: isAddingPositionToMember,
  } = useAddPositionToMember();

  const availablePositions = useMemo(() => {
    return createSelectOption(memberPositionsList ?? [], (position) => ({
      label: convertUppercaseToCapitalize(position?.name),
      value: String(position?.id),
    }));
  }, [memberPositionsList]);

  const handleFormSubmit = (values: AddSecondaryPositionFormSchema) => {
    handleAddPositionToMember(
      {
        memberId,
        payload: {
          is_primary: false,
          position_id: +values.positionId,
        },
      },
      {
        onSuccess: () => {
          setValue('positionId', '');
        },
      },
    );
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <div className="grid md:grid-cols-8 items-center gap-x-2">
        <div className="md:col-span-6">
          <Select
            label="Secondary position"
            name="positionId"
            error={errors.positionId as FieldError}
            control={control}
            placeholder="Select new secondary position"
            options={availablePositions}
            isLoading={isLoadingMemberPositions}
            onChange={(value) => {
              setValue('positionId', value as string);
            }}
            onClear={() => setValue('positionId', '')}
            className="py-[10px]"
            maxMenuHeight={100}
          />
        </div>

        <div className="mt-2 md:mt-6 md:col-span-2">
          <Button
            type="submit"
            disabled={!isDirty || isAddingPositionToMember}
            className="w-full"
            isLoading={isAddingPositionToMember}
          >
            Add Position
          </Button>
        </div>
      </div>
    </form>
  );
}
