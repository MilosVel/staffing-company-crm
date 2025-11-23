import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog/confirmation-dialog';

type DeleteAgentOutletConfirmationProps = {
  outletToDelete: string;
  isOpen: boolean;
  onOpenChange: VoidFunction;
  onConfirm: VoidFunction;
  isLoading: boolean;
};

export function DeleteAgentOutletConfirmation({
  outletToDelete,
  isOpen,
  onOpenChange,
  onConfirm,
  isLoading,
}: DeleteAgentOutletConfirmationProps) {
  return (
    <ConfirmationDialog
      title="Delete Outlet"
      body={
        <p>
          Are you sure you want to remove{' '}
          <span className="font-semibold">{outletToDelete}</span>?
        </p>
      }
      isOpen={isOpen}
      lightBackdrop
      onOpenChange={onOpenChange}
      confirmButton={
        <Button
          variant="destructive"
          onClick={onConfirm}
          isLoading={isLoading}
          disabled={isLoading}
        >
          Delete
        </Button>
      }
    />
  );
}
