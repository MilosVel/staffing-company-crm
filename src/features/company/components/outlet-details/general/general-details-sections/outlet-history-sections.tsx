import type { IOutlet } from '@/api/crm/dto/base-dto';
import { formatISOString } from '@/utils/format-date';

type OutletHistorySectionProps = {
  outletDetails: IOutlet;
};

export function OutletHistorySection({
  outletDetails,
}: OutletHistorySectionProps) {
  return (
    <div className="py-6">
      <p className="font-semibold">
        Working with us since:{' '}
        <span className="font-normal">
          {formatISOString({
            date: outletDetails?.created_at,
            formatOption: 'MM/dd/yyyy',
            timezone: outletDetails?.timezone,
          })}
        </span>
      </p>
    </div>
  );
}
