import { memo } from 'react';

import type { IOutlet } from '@/api/crm/dto/base-dto';
import { Avatar } from '@/components/ui/avatar';
import { OutletBusinessType } from '@/features/company/components/outlets-table/outlet-business-type';
import { OutletStatusBadge } from '@/features/company/components/outlets-table/outlet-status-badge';

type OutletDetailsInfoProps = {
  outletDetails: IOutlet | undefined;
};

function OutletGeneralInfoComponent({ outletDetails }: OutletDetailsInfoProps) {
  return (
    <div className="flex items-center gap-x-4">
      <Avatar
        photo={outletDetails?.company?.logo_url || ''}
        placeholderFallback="company"
        className="w-[120px] h-auto"
      />

      <div className="flex flex-col gap-y-1 items-start">
        <p className="text-md">{outletDetails?.company?.name}</p>
        <div className="flex items-center gap-x-3 mb-1">
          <div className="flex flex-col md:flex-row md:items-center gap-x-2">
            <p className="text-lg font-semibold">{outletDetails?.name}</p>
            <OutletBusinessType
              outletBusinessType={outletDetails?.type || ''}
              className="text-primary font-semibold text-lg"
              prefix="@"
            />
          </div>
        </div>
        <OutletStatusBadge outletStatus={outletDetails?.status || ''} />
      </div>
    </div>
  );
}

export const OutletGeneralInfo = memo(OutletGeneralInfoComponent);
