import { useParams } from 'react-router';

import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog';
import { useDeleteOutletSpecialDate } from '@/features/company/api/mutations/outlet/use-delete-outlet-special-date';
import { useDisclosure } from '@/hooks';

type DeleteSpecialDateFormProps = {
  date: string;
  triggerButton: React.ReactNode;
  formattedDate: string;
};

export function DeleteSpecialDateForm({
  date,
  triggerButton,
  formattedDate,
}: DeleteSpecialDateFormProps) {
  const { outletId } = useParams();
  const { toggle, isOpen } = useDisclosure();

  const {
    mutate: handleDeleteOutletSpecialDate,
    isPending: isDeletingOutletSpecialDate,
  } = useDeleteOutletSpecialDate({
    onSuccess: toggle,
  });

  const handleConfirmDeleteSpecialDate = () => {
    handleDeleteOutletSpecialDate({
      outletId: outletId as string,
      specialDateToDelete: date,
    });
  };

  return (
    <ConfirmationDialog
      title="Delete special date"
      body={
        <p>
          Are you sure you want to remove{' '}
          <span className="font-semibold">{formattedDate}</span>?
        </p>
      }
      isOpen={isOpen}
      onOpenChange={toggle}
      icon="danger"
      triggerButton={triggerButton}
      confirmButton={
        <Button
          isLoading={isDeletingOutletSpecialDate}
          disabled={isDeletingOutletSpecialDate}
          type="button"
          variant="destructive"
          onClick={handleConfirmDeleteSpecialDate}
          className="max-w-lg overflow-auto"
        >
          Confirm
        </Button>
      }
    />
  );
}
