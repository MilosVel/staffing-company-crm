import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog/confirmation-dialog';

type DeleteAllSpecialDatesDialogConfirmationProps = {
  isOpen: boolean;
  onOpenChange: VoidFunction;
  onConfirm: VoidFunction;
  isLoading: boolean;
};

export function DeleteAllSpecialDatesDialogConfirmation({
  isOpen,
  onOpenChange,
  onConfirm,
  isLoading,
}: DeleteAllSpecialDatesDialogConfirmationProps) {
  return (
    <ConfirmationDialog
      title="Delete All Special Dates"
      body={
        <p>
          Are you sure you want to remove{' '}
          <span className="font-semibold">All Special Dates</span>?
        </p>
      }
      isOpen={isOpen}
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
