import type { IManageMemberOutletPositionPrice } from '@/api/members/dto/members-dto';
import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog';
import { useDeleteMemberOutletPosition } from '@/features/members/api/mutations/rates-and-instant/outlet-position/use-delete-member-outlet-position';
import { useDisclosure } from '@/hooks';

type DeleteMemberOutletPositionFormProps = {
  position: IManageMemberOutletPositionPrice;
  triggerButton: React.ReactElement;
};

export const DeleteMemberOutletPositionForm = ({
  position,
  triggerButton,
}: DeleteMemberOutletPositionFormProps) => {
  const { isOpen, toggle } = useDisclosure();

  const { mutate, isPending } = useDeleteMemberOutletPosition({
    onSuccess: toggle,
  });

  return (
    <ConfirmationDialog
      isOpen={isOpen}
      onOpenChange={toggle}
      icon="danger"
      title="Delete Rate/Charge"
      body={`Are You sure You want to delete this Outlet Position Rate/Charge?`}
      triggerButton={triggerButton}
      confirmButton={
        <Button
          isLoading={isPending}
          disabled={isPending}
          type="button"
          variant="destructive"
          onClick={() => {
            mutate({
              member_id: position.member_id,
              outlet_id: position.outlet_id,
              position_id: position.position_id,
            });
          }}
        >
          Confirm
        </Button>
      }
    />
  );
};
