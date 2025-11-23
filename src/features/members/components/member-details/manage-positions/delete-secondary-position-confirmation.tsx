import { InfoAlert } from '@/components/ui/alert/info-alert';
import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog/confirmation-dialog';

type DeleteSecondaryPositionConfirmationProps = {
  positionToDelete: string;
  isOpen: boolean;
  onOpenChange: VoidFunction;
  onConfirm: VoidFunction;
  isLoading: boolean;
};

export function DeleteSecondaryPositionConfirmation({
  positionToDelete,
  isOpen,
  onOpenChange,
  onConfirm,
  isLoading,
}: DeleteSecondaryPositionConfirmationProps) {
  return (
    <ConfirmationDialog
      title="Delete Secondary Position"
      body={
        <>
          <p>
            Are you sure you want to remove{' '}
            <span className="font-semibold">{positionToDelete}</span> as a
            secondary position?
          </p>
          <InfoAlert
            content={
              <p>
                Position can not be deleted if Member has active Shifts with
                this Position, or is engaged in any outlet with this Position.
              </p>
            }
          />
        </>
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
