import { Pencil } from 'lucide-react';

import type { IOutlet } from '@/api/crm/dto/base-dto';
import { OutletVerificationModal } from '@/features/company/components/outlet-details/general/general-details-sections/outlet-verification-modal';
import { UpdateOutletForm } from '@/features/company/components/update-outlet/update-outlet-form';
import { formatOutletAddress } from '@/features/company/utils';
import { OUTLET_STATUS } from '@/shared/constants';
import { removeLeadingOneFromPhone } from '@/utils/format-phone';

type OutletGeneralSectionProps = {
  outletDetails: IOutlet;
  hasWritePermission: boolean;
};

export function OutletGeneralSection({
  outletDetails,
  hasWritePermission,
}: OutletGeneralSectionProps) {
  return (
    <div className="border-b pb-6 flex flex-col gap-y-4">
      {outletDetails?.status === OUTLET_STATUS.IN_REVIEW && (
        <OutletVerificationModal outletDetails={outletDetails} />
      )}

      <UpdateOutletForm
        outletDetails={outletDetails}
        triggerButton={
          <button
            type="button"
            className="flex items-center gap-x-2 outline-none w-fit"
            disabled={!hasWritePermission}
          >
            {hasWritePermission && (
              <>
                <p className="font-semibold">Outlet general</p>
                <Pencil strokeWidth={1.5} className="size-4" />
              </>
            )}
          </button>
        }
      />

      <div className="flex flex-col gap-y-3">
        <div className="flex flex-col md:flex-row md:items-center md:gap-x-3">
          <p className="font-semibold">
            Email: <span className="font-normal">{outletDetails?.email}</span>
          </p>
        </div>
        <p className="font-semibold">
          Phone:{' '}
          <span className="font-normal">
            {removeLeadingOneFromPhone(outletDetails?.phone_number || '')}
          </span>
        </p>
        <p className="font-semibold">
          Address:{' '}
          <span className="font-normal">
            {formatOutletAddress(outletDetails)}
          </span>
        </p>
      </div>
    </div>
  );
}
