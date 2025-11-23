import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog';
import { useDeleteOutletManager } from '@/features/company/api/mutations/outlet/use-delete-outlet-manager';
import { useDisclosure } from '@/hooks';

type UnassignManagerProps = {
  managerId: number;
  outletId: string;
  managerName: string;
  triggerButton: React.ReactNode;
};

export const UnassignManager = ({
  managerId,
  managerName,
  triggerButton,
  outletId,
}: UnassignManagerProps) => {
  const { isOpen, toggle } = useDisclosure();

  const { mutate, isPending } = useDeleteOutletManager({
    onSuccess: toggle,
  });

  return (
    <ConfirmationDialog
      isOpen={isOpen}
      onOpenChange={toggle}
      icon="danger"
      title="Unassign Manager"
      body={
        <p>
          Are you sure you want to unassign{' '}
          <span className="font-semibold">{managerName}</span>?
        </p>
      }
      triggerButton={triggerButton}
      confirmButton={
        <Button
          isLoading={isPending}
          disabled={isPending}
          type="button"
          variant="destructive"
          onClick={() =>
            mutate({
              managerId,
              outletId: +outletId,
            })
          }
        >
          Confirm
        </Button>
      }
    />
  );
};
