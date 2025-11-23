import { Pencil } from 'lucide-react';

import type { IOutlet } from '@/api/crm/dto/base-dto';
import { UpdateOutletShiftDurationForm } from '@/features/company/components/update-outlet/shift-duration/update-outlet-shift-duration-form';
import { UpdateOutletInvoiceStartDayForm } from '@/features/company/components/update-outlet/update-invoice-start-day-form';
import { UpdateOutletBreakForm } from '@/features/company/components/update-outlet/update-outlet-break-form';
import { UpdateOutletGeofenceForm } from '@/features/company/components/update-outlet/update-outlet-geofence-radius-form';
import { UpdateOutletStartDayForm } from '@/features/company/components/update-outlet/update-outlet-start-day-form';
import { useGetShiftsSettings } from '@/shared/api/queries/';
import { BREAK_TYPE } from '@/shared/constants';
import { formatFixedBreak } from '@/shared/utils';
import {
  convertUppercaseToCapitalize,
  formatValueWithUnit,
} from '@/utils/common';
import { formatMinutesInFullTime } from '@/utils/format-time';

type OutletConfigurationSectionProps = {
  outletDetails: IOutlet;
  hasWritePermission: boolean;
};

export function OutletConfigurationSection({
  outletDetails,
  hasWritePermission,
}: OutletConfigurationSectionProps) {
  const { data: shiftsSettingsData } = useGetShiftsSettings();

  const geofenceRadiusInMeters = formatValueWithUnit(
    outletDetails?.geofence_radius_in_meters,
    'm',
  );

  const minimumShiftDuration = formatMinutesInFullTime(
    outletDetails?.default_min_shift_length
      ? shiftsSettingsData?.min_shift_length_in_minutes || 0
      : outletDetails?.min_shift_length_in_minutes,
  ).fullTime;

  const maximumShiftDuration = formatMinutesInFullTime(
    outletDetails?.default_max_shift_length
      ? shiftsSettingsData?.max_shift_length_in_minutes || 0
      : outletDetails?.max_shift_length_in_minutes,
  ).fullTime;

  const outletBreak =
    outletDetails.break_type === BREAK_TYPE.FIXED
      ? formatFixedBreak(
          outletDetails?.break_duration_in_minutes,
          outletDetails?.break_after_work_period_in_minutes,
        )
      : `${convertUppercaseToCapitalize(outletDetails.break_type)} break`;

  return (
    <div className="border-b py-6 flex flex-col gap-y-4">
      <p className="font-semibold">Configuration</p>
      <UpdateOutletStartDayForm
        outletDetails={outletDetails}
        triggerButton={
          <button
            type="button"
            className="flex items-center gap-x-2 outline-none w-fit"
            disabled={!hasWritePermission}
          >
            <p className="font-semibold">
              Weekday Start:{' '}
              <span className="font-normal">
                {outletDetails?.week_start_day}
              </span>
            </p>
            {hasWritePermission && (
              <Pencil strokeWidth={1.5} className="size-4" />
            )}
          </button>
        }
      />
      <UpdateOutletGeofenceForm
        outletDetails={outletDetails}
        triggerButton={
          <button
            type="button"
            className="flex items-center gap-x-2 outline-none w-fit"
            disabled={!hasWritePermission}
          >
            <p className="font-semibold">
              Geofence Radius:{' '}
              <span className="font-normal">{geofenceRadiusInMeters}</span>
            </p>
            {hasWritePermission && (
              <Pencil strokeWidth={1.5} className="size-4" />
            )}
          </button>
        }
      />
      <UpdateOutletBreakForm
        outletDetails={outletDetails}
        triggerButton={
          <button
            type="button"
            className="flex items-center gap-x-2 outline-none w-fit"
            disabled={!hasWritePermission}
          >
            <p className="font-semibold">
              Break: <span className="font-normal">{outletBreak}</span>
            </p>
            {hasWritePermission && (
              <Pencil strokeWidth={1.5} className="size-4" />
            )}
          </button>
        }
      />
      <UpdateOutletShiftDurationForm
        defaultMinimumShiftDuration={
          shiftsSettingsData?.min_shift_length_in_minutes || 0
        }
        defaultMaximumShiftDuration={
          shiftsSettingsData?.max_shift_length_in_minutes || 0
        }
        outletDetails={outletDetails}
        triggerButton={
          <button
            type="button"
            className="outline-none w-fit text-left flex items-center gap-x-2"
            disabled={!hasWritePermission}
          >
            <p className="font-semibold">
              Min and max shift duration:{' '}
              <span className="font-normal">
                {minimumShiftDuration} / {maximumShiftDuration}
              </span>
            </p>
            {hasWritePermission && (
              <div>
                <Pencil strokeWidth={1.5} className="size-4" />
              </div>
            )}
          </button>
        }
      />

      <UpdateOutletInvoiceStartDayForm
        outletDetails={outletDetails}
        triggerButton={
          <button
            type="button"
            className="flex items-center gap-x-2 outline-none w-fit"
            disabled={!hasWritePermission}
          >
            <p className="font-semibold">
              Invoice Day:{' '}
              <span className="font-normal">{outletDetails?.invoice_day}</span>
            </p>
            {hasWritePermission && (
              <Pencil strokeWidth={1.5} className="size-4" />
            )}
          </button>
        }
      />
    </div>
  );
}
