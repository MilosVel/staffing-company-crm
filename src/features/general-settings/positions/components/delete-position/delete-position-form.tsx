import { Info } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog';
import { useDeletePosition } from '@/features/general-settings/positions/api/mutations';
import { useDisclosure } from '@/hooks';

type DeletePositionFormProps = {
  positionId: number;
  positionName: string;
  triggerButton: React.ReactNode;
};

export function DeletePositionForm({
  positionId,
  positionName,
  triggerButton,
}: DeletePositionFormProps) {
  const { toggle, isOpen } = useDisclosure();

  const { mutate, isPending } = useDeletePosition({
    onSuccess: toggle,
  });

  const onDeleteGeneralPosition = () => {
    mutate({
      positionId,
    });
  };

  return (
    <ConfirmationDialog
      isOpen={isOpen}
      onOpenChange={toggle}
      icon="danger"
      triggerButton={triggerButton}
      title="Delete general position"
      body={
        <>
          <p>Are you sure you want to delete {positionName} position?</p>
          <div className="flex md:items-center gap-x-2 rounded-md bg-warning-foreground dark:bg-warning/20 p-3 mt-3">
            <Info className="size-6 text-warning shrink-0" strokeWidth={1.5} />
            <p className="font-lexend text-warning">
              Position delete is not possible if position is used in outlet or
              member setup
            </p>
          </div>
        </>
      }
      confirmButton={
        <Button
          isLoading={isPending}
          disabled={isPending}
          type="button"
          variant="destructive"
          onClick={onDeleteGeneralPosition}
          className="max-w-lg overflow-auto"
        >
          Confirm
        </Button>
      }
    />
  );
}
