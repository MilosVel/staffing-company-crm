import { useMemo } from 'react';
import { toast } from 'sonner';
import { z } from 'zod';

import { InfoAlert } from '@/components/ui/alert/info-alert';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form } from '@/components/ui/form';
import { Select } from '@/components/ui/form/select';
import { useAddPositionToMember } from '@/features/members/api/mutations/profile/use-add-position-to-member';
import { useDeleteMemberPosition } from '@/features/members/api/mutations/profile/use-delete-member-position';
import { useGetMemberAvailablePositions } from '@/features/members/api/queries/profile/use-get-member-available-positions';
import { useDisclosure } from '@/hooks';
import {
  convertUppercaseToCapitalize,
  createSelectOption,
} from '@/utils/common';
import { handleError } from '@/utils/handle-error';

const updatePrimaryPositionSchema = z.object({
  positionId: z.string().min(1, 'Position is required'),
});

type UpdatePrimaryPositionSchema = z.infer<typeof updatePrimaryPositionSchema>;

type EditPrimaryPositionFormProps = {
  triggerButton: React.ReactElement;
  primaryPositionId: number;
  memberId: number;
};

export function EditPrimaryPositionForm({
  triggerButton,
  primaryPositionId,
  memberId,
}: EditPrimaryPositionFormProps) {
  const editPrimaryPositionModalActions = useDisclosure();

  const { data: memberPositionsList, isLoading: isLoadingMemberPositions } =
    useGetMemberAvailablePositions({
      memberId,
    });

  const {
    isPending: isAddingPositionToMember,
    mutateAsync: handleAddPositionToMember,
  } = useAddPositionToMember();

  const {
    isPending: isDeletingMemberPosition,
    mutateAsync: handleDeleteMemberPosition,
  } = useDeleteMemberPosition({
    onSuccess: () => {},
  });

  const positions = useMemo(() => {
    return createSelectOption(memberPositionsList ?? [], (position) => ({
      label: convertUppercaseToCapitalize(position?.name),
      value: String(position?.id),
    }));
  }, [memberPositionsList]);

  const handleFormSubmit = async ({
    positionId,
  }: UpdatePrimaryPositionSchema) => {
    try {
      await handleDeleteMemberPosition({
        memberId,
        positionId: +primaryPositionId,
      });

      await handleAddPositionToMember({
        memberId,
        payload: {
          position_id: +positionId,
          is_primary: true,
        },
      });

      editPrimaryPositionModalActions.close();
    } catch (error) {
      toast.error(handleError(error as Error));
    }
  };

  const isLoading = isAddingPositionToMember || isDeletingMemberPosition;

  const updatePrimaryPositionForm = (
    <Form
      options={{
        defaultValues: {
          positionId: '',
        },
      }}
      onSubmit={handleFormSubmit}
      schema={updatePrimaryPositionSchema}
      className="mt-2"
    >
      {({ control, setValue, formState: { errors, isDirty } }) => {
        return (
          <>
            <div className="space-y-2">
              <Select
                name="positionId"
                error={errors.positionId}
                control={control}
                placeholder="Select position"
                options={positions}
                onChange={(value) => {
                  setValue('positionId', String(value));
                }}
                onClear={() => setValue('positionId', '')}
                className="py-[10px]"
                maxMenuHeight={100}
                isLoading={isLoadingMemberPositions}
              />
              <InfoAlert
                content={
                  <p>
                    Position can not be changed if Member has active Shifts with
                    this Position, or is engaged in any outlet with this
                    Position.
                  </p>
                }
              />
            </div>

            <div className="flex gap-x-4 justify-end">
              <Button
                variant="outline"
                type="button"
                onClick={editPrimaryPositionModalActions.close}
                disabled={isLoading}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                isLoading={isLoading}
                disabled={!isDirty || isLoading}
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
      title="Change primary position"
      triggerButton={triggerButton}
      isOpen={editPrimaryPositionModalActions.isOpen}
      onOpenChange={editPrimaryPositionModalActions.toggle}
      content={updatePrimaryPositionForm}
      className="max-w-md"
    />
  );
}
