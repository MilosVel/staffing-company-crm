import { Clock, Coffee, DollarSign } from 'lucide-react';

import type { IShift } from '@/api/crm/dto/shifts-dto';
import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { InfoAlert } from '@/components/ui/alert/info-alert';
import { WarningAlert } from '@/components/ui/alert/warning-alert';
import {
  SHIFT_ACTIONS_ALLOWED_STATES,
  SHIFT_TYPE,
} from '@/features/shifts/config';
import { InvoiceRoundupSettings } from '@/features/shifts/shift-details/components/invoice-roundup-settings';
import { NoChargeSettingsSection } from '@/features/shifts/shift-details/components/no-charge-settings-section';
import { NoRateSettingsSection } from '@/features/shifts/shift-details/components/no-rate-settings-section';
import { PayrollRoundupSettings } from '@/features/shifts/shift-details/components/payroll-roundup-settings';
import { SpecialShiftSettingsSection } from '@/features/shifts/shift-details/components/special-shift-settings-section';
import { checkIsShiftStatusAllowed } from '@/features/shifts/utils/check-is-shift-status-allowed';
import { BREAK_TYPE } from '@/shared/constants';
import { formatFixedBreak } from '@/shared/utils';
import { usePermissionsData } from '@/store';
import {
  convertUppercaseToCapitalize,
  formatUnderscoreStringToCapitalize,
} from '@/utils/common';
import { formatCurrency } from '@/utils/format-currency';
import { formatISOString } from '@/utils/format-date';
import { cn } from '@/utils/theme';

type ShiftSettingsSectionProps = {
  shiftDetails: IShift;
};

export function ShiftSettingsSection({
  shiftDetails,
}: ShiftSettingsSectionProps) {
  const { permissions } = usePermissionsData();

  const isSpecialShift = shiftDetails.type === SHIFT_TYPE.SPECIAL;

  const isSpecialFeatureAvailable =
    checkIsShiftStatusAllowed(
      shiftDetails.status,
      SHIFT_ACTIONS_ALLOWED_STATES.SET_SPECIAL_CHARGE_AND_RATE.ALLOWED_STATES,
    ) && isSpecialShift;

  const isNoRateFeatureAvailable = checkIsShiftStatusAllowed(
    shiftDetails.status,
    SHIFT_ACTIONS_ALLOWED_STATES.MARK_AS_NO_RATE_SHIFT.ALLOWED_STATES,
  );

  const isNoChargeFeatureAvailable = checkIsShiftStatusAllowed(
    shiftDetails.status,
    SHIFT_ACTIONS_ALLOWED_STATES.MARK_AS_NO_CHARGE_SHIFT.ALLOWED_STATES,
  );

  const isDoNotRoundupToMinimumHoursFeatureAvailable =
    checkIsShiftStatusAllowed(
      shiftDetails.status,
      SHIFT_ACTIONS_ALLOWED_STATES.DO_NOT_ROUNDUP_TO_MINIMUM_HOURS
        .ALLOWED_STATES,
    );

  const outletBreak =
    shiftDetails.break_type === BREAK_TYPE.FIXED
      ? `with Fixed break of ${formatFixedBreak(
          shiftDetails.break_duration_in_minutes,
          shiftDetails.break_after_work_period_in_minutes,
        )}`
      : `with ${convertUppercaseToCapitalize(shiftDetails.break_type)} break`;

  return (
    <div className="bg-card border rounded-sm shadow-xs">
      <div className="px-4 sm:px-6 py-4 border-b">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="flex-1">
            <h1 className="text-lg sm:text-xl font-lexend text-foreground">
              {shiftDetails.position.position_name}
            </h1>

            <div className="flex flex-col gap-y-3 text-sm text-muted-foreground mt-3">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 shrink-0" />
                <span className="text-sm">
                  {formatISOString({
                    date: shiftDetails.shift_hours.start_time,
                    formatOption: 'eee, M/d, h:mm a',
                    timezone: shiftDetails.shift_hours.timezone,
                  })}{' '}
                  -{' '}
                  {formatISOString({
                    date: shiftDetails.shift_hours.end_time,
                    formatOption: 'eee, M/d, h:mm a',
                    timezone: shiftDetails.shift_hours.timezone,
                  })}
                </span>
              </div>

              <div className="flex items-center gap-2 text-muted-foreground text-sm">
                <Coffee className="w-4 h-4 shrink-0" />
                <span>
                  {`${convertUppercaseToCapitalize(shiftDetails.type)} shift`}{' '}
                  {outletBreak}
                </span>
              </div>

              <div className="pt-2 border-t">
                <div className="flex items-start gap-2 text-sm">
                  <DollarSign className="w-4 h-4 shrink-0 text-muted-foreground mt-0.5" />
                  <div className="flex flex-col gap-1">
                    <div className="flex">
                      <span className="text-muted-foreground w-14">Rate:</span>
                      <span className="text-success font-normal">
                        {shiftDetails.rate.hourly_rate
                          ? `${formatCurrency(shiftDetails.rate.hourly_rate)}/h`
                          : 'No Rate'}
                      </span>
                    </div>
                    <div className="flex">
                      <span className="text-muted-foreground w-14">
                        Charge:
                      </span>
                      <span className="text-success font-normal">
                        {shiftDetails.rate.hourly_charge
                          ? `${formatCurrency(shiftDetails.rate.hourly_charge)}/h`
                          : 'No Charge'}
                      </span>
                    </div>
                  </div>
                </div>

                <WithContentPolicyGuard
                  isPolicyValid={
                    permissions?.shift?.no_minimum_roundup_charge?.write ||
                    permissions?.shift?.no_minimum_roundup_rate?.write ||
                    permissions?.shift?.no_rate?.write ||
                    permissions?.shift?.no_charge?.write
                  }
                >
                  <div className="pt-4 border-t mt-4">
                    <div className="space-y-4">
                      <h3 className="text-sm font-medium text-foreground mb-3">
                        Shift Settings
                      </h3>

                      <div className="space-y-4">
                        <WithContentPolicyGuard
                          isPolicyValid={
                            permissions?.shift?.no_minimum_roundup_charge?.write
                          }
                        >
                          <InvoiceRoundupSettings
                            shiftDetails={shiftDetails}
                            isFormDisabled={
                              !isDoNotRoundupToMinimumHoursFeatureAvailable
                            }
                          />
                        </WithContentPolicyGuard>

                        <WithContentPolicyGuard
                          isPolicyValid={
                            permissions?.shift?.no_minimum_roundup_rate?.write
                          }
                        >
                          <PayrollRoundupSettings
                            shiftDetails={shiftDetails}
                            isFormDisabled={
                              !isDoNotRoundupToMinimumHoursFeatureAvailable
                            }
                          />
                        </WithContentPolicyGuard>

                        <WithContentPolicyGuard
                          isPolicyValid={permissions?.shift?.no_rate?.write}
                        >
                          <NoRateSettingsSection
                            shiftDetails={shiftDetails}
                            isFormDisabled={!isNoRateFeatureAvailable}
                          />
                        </WithContentPolicyGuard>

                        <WithContentPolicyGuard
                          isPolicyValid={permissions?.shift?.no_charge?.write}
                        >
                          <NoChargeSettingsSection
                            shiftDetails={shiftDetails}
                            isFormDisabled={!isNoChargeFeatureAvailable}
                          />
                        </WithContentPolicyGuard>
                      </div>
                    </div>
                  </div>
                </WithContentPolicyGuard>
              </div>
              <WithContentPolicyGuard
                isPolicyValid={permissions?.shift?.single_special_price?.write}
              >
                {isSpecialShift && (
                  <SpecialShiftSettingsSection
                    shiftDetails={shiftDetails}
                    isFormDisabled={!isSpecialFeatureAvailable}
                  />
                )}
              </WithContentPolicyGuard>

              <div
                className={cn('grid md:grid-cols-2 gap-3', {
                  'md:grid-cols-3': shiftDetails.is_overnight,
                })}
              >
                <div>
                  {shiftDetails.pending_requests > 0 ? (
                    <WarningAlert
                      content={
                        <p>{shiftDetails.pending_requests} pending requests</p>
                      }
                    />
                  ) : (
                    <InfoAlert content={<p>No pending requests</p>} />
                  )}
                </div>
                <div>
                  <InfoAlert
                    content={
                      <p>
                        {shiftDetails.instant_payment
                          ? 'Instant payment is available'
                          : 'Instant payment is not available'}
                      </p>
                    }
                  />
                </div>
                {shiftDetails.shift_hours.is_overnight && (
                  <div>
                    <WarningAlert content={<p>Overnight shift</p>} />
                  </div>
                )}
                {shiftDetails.price_type && (
                  <div>
                    <WarningAlert
                      content={
                        <p>
                          {formatUnderscoreStringToCapitalize(
                            shiftDetails.price_type,
                          )}
                        </p>
                      }
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
