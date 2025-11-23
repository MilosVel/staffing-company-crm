import { Pencil } from 'lucide-react';

import type { IManageShiftSettings } from '@/api/crm/dto/shifts-dto';
import { PayrollStartDayForm } from '@/features/general-settings/shifts-settings/components/accounting/payroll-start-day-form';
import { StandardInstantFee } from '@/features/general-settings/shifts-settings/components/accounting/standard-instant-fee';
import { AutoClockoutAfterShift } from '@/features/general-settings/shifts-settings/components/automatic-clockout/auto-clockout-after-shift-ends';
import { ClockInEnabledBeforeShift } from '@/features/general-settings/shifts-settings/components/clockin-enabled/clockin-enabled-before-shift-start-in-mitutes';
import { GeofenceAlertConfiguration } from '@/features/general-settings/shifts-settings/components/geolocation/geofence-alert-configuration';
import { GeofenceClockoutDistance } from '@/features/general-settings/shifts-settings/components/geolocation/geofence-clockout-distance';
import { PositionTrackFrequency } from '@/features/general-settings/shifts-settings/components/geolocation/position-track-frequency';
import { ShiftCancellationTimeForm } from '@/features/general-settings/shifts-settings/components/minumum-cancellation-time/shift-cancellation-time-form';
import { ShiftDurationConfigurationForm } from '@/features/general-settings/shifts-settings/components/shift-duration-configuration/shift-duration-configuration-form';
import { ShiftsLoader } from '@/features/general-settings/shifts-settings/components/shifts-loader';
import { LateClockIn } from '@/features/general-settings/shifts-settings/late-clockin/late-clockin';
import { formatShiftSettings } from '@/features/general-settings/shifts-settings/utils/format-shift-settings';
import { useGetShiftsSettings } from '@/shared/api/queries/use-get-shifts-settings';
import { usePermissionsData } from '@/store/permissions/permissions-store';
import { cn } from '@/utils/theme';

export function ShiftsSettingsRoute() {
  const { permissions } = usePermissionsData();

  const generalSettingsShiftsWritePermission =
    permissions?.admin?.shift_settings?.write;

  const { data: shiftsSettingsData, isLoading } = useGetShiftsSettings();

  const {
    minShiftLength,
    maxShiftLength,
    minimumWithdrawalTime,
    earlyClockInEnabled,
    lateClockInEnabled,
    autoClockOutAfterShift,
    clockOutEnabledOutsideGeofence,
    positionTrackingFrequency,
    standardInstantFee,
  } = formatShiftSettings(shiftsSettingsData);

  if (isLoading) {
    return <ShiftsLoader />;
  }

  return (
    <div className="bg-card border rounded-md p-5 flex flex-col gap-y-5 mt-5">
      <div className="border-b pb-5 flex flex-col gap-y-4">
        <p className="font-semibold">Shift Duration</p>
        <ShiftDurationConfigurationForm
          shiftsSettingsData={shiftsSettingsData as IManageShiftSettings}
          triggerButton={
            <button
              type="button"
              className={cn(
                'outline-none w-fit text-left flex items-center gap-x-2',
                {
                  'cursor-default': !generalSettingsShiftsWritePermission,
                },
              )}
              disabled={!generalSettingsShiftsWritePermission}
            >
              <p className="font-semibold">
                Min and max shift duration:{' '}
                <span className="font-normal">
                  {minShiftLength}
                  {' / '}
                  {maxShiftLength}
                </span>
              </p>
              {generalSettingsShiftsWritePermission && (
                <div>
                  <Pencil strokeWidth={1.5} className="size-4" />
                </div>
              )}
            </button>
          }
        />
      </div>
      <div className="border-b pb-5 flex flex-col gap-y-4">
        <p className="font-semibold">Shift Settings</p>
        <ShiftCancellationTimeForm
          shiftsSettingsData={shiftsSettingsData as IManageShiftSettings}
          triggerButton={
            <button
              type="button"
              className={cn(
                'outline-none w-fit text-left flex items-center gap-x-2',
                {
                  'cursor-default': !generalSettingsShiftsWritePermission,
                },
              )}
              disabled={!generalSettingsShiftsWritePermission}
            >
              <p className="font-semibold">
                Shift cancellation deadline:{' '}
                <span className="font-normal">{minimumWithdrawalTime}</span>
              </p>
              {generalSettingsShiftsWritePermission && (
                <div>
                  <Pencil strokeWidth={1.5} className="size-4" />
                </div>
              )}
            </button>
          }
        />
        <ClockInEnabledBeforeShift
          shiftsSettingsData={shiftsSettingsData as IManageShiftSettings}
          triggerButton={
            <button
              type="button"
              className={cn(
                'outline-none w-fit text-left flex items-center gap-x-2',
                {
                  'cursor-default': !generalSettingsShiftsWritePermission,
                },
              )}
              disabled={!generalSettingsShiftsWritePermission}
            >
              <p className="font-semibold">
                Early clock-in:{' '}
                <span className="font-normal">{earlyClockInEnabled}</span>
              </p>
              {generalSettingsShiftsWritePermission && (
                <div>
                  <Pencil strokeWidth={1.5} className="size-4" />
                </div>
              )}
            </button>
          }
        />
        <LateClockIn
          shiftsSettingsData={shiftsSettingsData as IManageShiftSettings}
          triggerButton={
            <button
              type="button"
              className={cn(
                'outline-none w-fit text-left flex items-center gap-x-2',
                {
                  'cursor-default': !generalSettingsShiftsWritePermission,
                },
              )}
              disabled={!generalSettingsShiftsWritePermission}
            >
              <p className="font-semibold">
                Late clock-in:{' '}
                <span className="font-normal">{lateClockInEnabled}</span>
              </p>
              {generalSettingsShiftsWritePermission && (
                <div>
                  <Pencil strokeWidth={1.5} className="size-4" />
                </div>
              )}
            </button>
          }
        />
        <AutoClockoutAfterShift
          shiftsSettingsData={shiftsSettingsData as IManageShiftSettings}
          triggerButton={
            <button
              type="button"
              className={cn(
                'outline-none w-fit text-left flex items-center gap-x-2',
                {
                  'cursor-default': !generalSettingsShiftsWritePermission,
                },
              )}
              disabled={!generalSettingsShiftsWritePermission}
            >
              <p className="font-semibold">
                Auto clock-out:{' '}
                <span className="font-normal">{autoClockOutAfterShift}</span>
              </p>
              {generalSettingsShiftsWritePermission && (
                <div>
                  <Pencil strokeWidth={1.5} className="size-4" />
                </div>
              )}
            </button>
          }
        />
      </div>

      <div className="border-b pb-5 flex flex-col gap-y-4">
        <p className="font-semibold">Geolocation</p>
        <GeofenceClockoutDistance
          shiftsSettingsData={shiftsSettingsData as IManageShiftSettings}
          triggerButton={
            <button
              type="button"
              className={cn(
                'outline-none w-fit text-left flex items-center gap-x-2',
                {
                  'cursor-default': !generalSettingsShiftsWritePermission,
                },
              )}
              disabled={!generalSettingsShiftsWritePermission}
            >
              <p className="font-semibold">
                Geofence clockout distance:{' '}
                <span className="font-normal">
                  {clockOutEnabledOutsideGeofence}
                </span>
              </p>
              {generalSettingsShiftsWritePermission && (
                <div>
                  <Pencil strokeWidth={1.5} className="size-4" />
                </div>
              )}
            </button>
          }
        />
        <PositionTrackFrequency
          shiftsSettingsData={shiftsSettingsData as IManageShiftSettings}
          triggerButton={
            <button
              type="button"
              className={cn(
                'outline-none w-fit text-left flex items-center gap-x-2',
                {
                  'cursor-default': !generalSettingsShiftsWritePermission,
                },
              )}
              disabled={!generalSettingsShiftsWritePermission}
            >
              <p className="font-semibold">
                Position track frequency:{' '}
                <span className="font-normal">{positionTrackingFrequency}</span>
              </p>
              {generalSettingsShiftsWritePermission && (
                <div>
                  <Pencil strokeWidth={1.5} className="size-4" />
                </div>
              )}
            </button>
          }
        />
        <GeofenceAlertConfiguration
          shiftsSettingsData={shiftsSettingsData as IManageShiftSettings}
          writePermission={generalSettingsShiftsWritePermission}
        />
      </div>

      <div className=" pb-5 flex flex-col gap-y-4">
        <p className="font-semibold">Accounting</p>
        <PayrollStartDayForm
          shiftsSettingsData={shiftsSettingsData as IManageShiftSettings}
          triggerButton={
            <button
              type="button"
              className={cn(
                'outline-none w-fit text-left flex items-center gap-x-2',
                {
                  'cursor-default': !generalSettingsShiftsWritePermission,
                },
              )}
              disabled={!generalSettingsShiftsWritePermission}
            >
              <p className="font-semibold">
                Payroll Day:{' '}
                <span className="font-normal">
                  {shiftsSettingsData?.payroll_day}
                </span>
              </p>
              {generalSettingsShiftsWritePermission && (
                <Pencil strokeWidth={1.5} className="size-4" />
              )}
            </button>
          }
        />

        <StandardInstantFee
          shiftsSettingsData={shiftsSettingsData as IManageShiftSettings}
          triggerButton={
            <button
              type="button"
              className={cn(
                'outline-none w-fit text-left flex items-center gap-x-2',
                {
                  'cursor-default': !generalSettingsShiftsWritePermission,
                },
              )}
              disabled={!generalSettingsShiftsWritePermission}
            >
              <p className="font-semibold">
                Standard Instant Fee:{' '}
                <span className="font-normal">{standardInstantFee}</span>
              </p>
              {generalSettingsShiftsWritePermission && (
                <div>
                  <Pencil strokeWidth={1.5} className="size-4" />
                </div>
              )}
            </button>
          }
        />
      </div>
    </div>
  );
}
