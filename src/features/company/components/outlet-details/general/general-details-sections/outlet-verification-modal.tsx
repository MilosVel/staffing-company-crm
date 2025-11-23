import { Pencil } from 'lucide-react';

import type { IOutlet } from '@/api/crm/dto/base-dto';
import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog';
import { useUpdateOutlet } from '@/features/company/api/mutations/outlet/use-update-outlet';
import { useDisclosure } from '@/hooks';
import { OUTLET_STATUS } from '@/shared/constants';

type OutletVerificationModalProps = {
  outletDetails: IOutlet;
};

export function OutletVerificationModal({
  outletDetails,
}: OutletVerificationModalProps) {
  const verifyOutletModalActions = useDisclosure();

  const { mutate, isPending } = useUpdateOutlet({
    onSuccess: verifyOutletModalActions.close,
  });

  return (
    <ConfirmationDialog
      icon="info"
      title="Verify outlet"
      body={
        <p>
          Are you sure you want to verify{' '}
          <span className="font-semibold">{outletDetails.name}</span>?
        </p>
      }
      isOpen={verifyOutletModalActions.isOpen}
      onOpenChange={verifyOutletModalActions.toggle}
      triggerButton={
        <button
          type="button"
          className="flex items-center gap-x-2 outline-none w-fit"
        >
          <p className="font-semibold text-warning">
            Outlet is not verified. <span>Verify outlet</span>
          </p>
          <Pencil strokeWidth={2} className="size-4 text-warning" />
        </button>
      }
      confirmButton={
        <Button
          isLoading={isPending}
          disabled={isPending}
          type="button"
          onClick={() =>
            mutate({
              outletId: outletDetails.id,
              payload: {
                ...outletDetails,
                status: OUTLET_STATUS.VERIFIED,
              },
            })
          }
        >
          Confirm
        </Button>
      }
    />
  );
}
