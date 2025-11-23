import type { IManageShiftSettings } from '@/api/crm/dto/shifts-dto';
import { formatValueWithUnit } from '@/utils/common';
import { formatTimeValue } from '@/utils/format-time';

export function formatShiftSettings(shiftsSettingsData?: IManageShiftSettings) {
  const minShiftLength = formatTimeValue(
    shiftsSettingsData?.min_shift_length_in_minutes,
  );
  const maxShiftLength = formatTimeValue(
    shiftsSettingsData?.max_shift_length_in_minutes,
  );
  const minimumWithdrawalTime = formatTimeValue(
    shiftsSettingsData?.minimum_withdrawal_time_in_minutes,
  );
  const earlyClockInEnabled = formatTimeValue(
    shiftsSettingsData?.early_clock_in_enabled_in_minutes,
  );
  const lateClockInEnabled = formatTimeValue(
    shiftsSettingsData?.late_clock_in_enabled_in_minutes,
  );
  const autoClockOutAfterShift = formatTimeValue(
    shiftsSettingsData?.auto_clock_out_after_shift_in_minutes,
  );
  const clockOutEnabledOutsideGeofence = formatValueWithUnit(
    shiftsSettingsData?.clock_out_enabled_outside_geofence_in_meters,
    'm',
  );
  const positionTrackingFrequency = formatTimeValue(
    shiftsSettingsData?.position_tracking_freq_on_shift_in_minutes,
  );

  const standardInstantFee = shiftsSettingsData?.standard_instant_fee_percent
    ? `${shiftsSettingsData?.standard_instant_fee_percent}%`
    : 'Not set';

  return {
    minShiftLength,
    maxShiftLength,
    minimumWithdrawalTime,
    earlyClockInEnabled,
    lateClockInEnabled,
    autoClockOutAfterShift,
    clockOutEnabledOutsideGeofence,
    positionTrackingFrequency,
    standardInstantFee,
  };
}
