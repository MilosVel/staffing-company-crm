import { DollarSign, Info } from 'lucide-react';
import { Controller } from 'react-hook-form';
import { useParams } from 'react-router';

import { Button } from '@/components/ui/button';
import { SingleDatePicker } from '@/components/ui/date-picker';
import { Form, Input } from '@/components/ui/form';
import { useManageOutletPosition } from '@/features/company/api/mutations/outlet/use-manage-outlet-positions';
import { useGetOutletDetails } from '@/features/company/api/queries/outlet/use-get-outlet-details';
import { useModalActions, useModalData } from '@/store/modal/modal-store';
import { formatCurrency } from '@/utils/format-currency';
import {
  convertDateToOutletMidnight,
  normalizeDate,
} from '@/utils/format-date';
import { createManagePositionsSchema } from '@/utils/validators';

export function OutletPositionManagementForm() {
  const { outletId } = useParams();

  const { data: outletDetails } = useGetOutletDetails({
    outletId: String(outletId),
  });

  const { outletPositionData } = useModalData();
  const { handleToggleModal } = useModalActions();

  const { mutate, isPending } = useManageOutletPosition({
    onSuccess: () => {
      handleToggleModal('outletPositionsManagement');
    },
  });

  const isEdit = !outletPositionData?.isCreatingNewPosition;

  return (
    <Form
      options={{
        reValidateMode: 'onChange',
        mode: 'onChange',
        defaultValues: {
          hourly_rate: String(
            outletPositionData.futureHourlyRate ||
              outletPositionData.hourlyRate ||
              '',
          ),
          special_hourly_rate: String(
            outletPositionData?.futureSpecialHourlyRate ||
              outletPositionData?.specialHourlyRate ||
              '',
          ),
          hourly_charge: String(
            outletPositionData?.futureHourlyCharge ||
              outletPositionData?.hourlyCharge ||
              '',
          ),
          special_hourly_charge: String(
            outletPositionData?.futureSpecialHourlyCharge ||
              outletPositionData?.specialHourlyCharge ||
              '',
          ),
          hourly_rate_valid_from: normalizeDate(
            outletPositionData.futureHourlyRateValidFrom || new Date(),
          ) as Date,
          hourly_charge_valid_from: normalizeDate(
            outletPositionData.futureHourlyChargeValidFrom || new Date(),
          ) as Date,
          special_hourly_rate_valid_from: normalizeDate(
            outletPositionData.futureSpecialHourlyRateValidFrom || new Date(),
          ) as Date,
          special_hourly_charge_valid_from: normalizeDate(
            outletPositionData.futureSpecialHourlyChargeValidFrom || new Date(),
          ) as Date,
        },
      }}
      onSubmit={({
        hourly_rate,
        hourly_charge,
        special_hourly_rate,
        special_hourly_charge,
        hourly_rate_valid_from,
        hourly_charge_valid_from,
        special_hourly_rate_valid_from,
        special_hourly_charge_valid_from,
      }) => {
        mutate({
          outletId: Number(outletId),
          payload: {
            position_prices: [
              {
                position_id: Number(outletPositionData?.positionId),
                hourly_rate: hourly_rate
                  ? +hourly_rate
                  : +(outletPositionData?.hourlyRate ?? 0),
                hourly_charge: hourly_charge
                  ? +hourly_charge
                  : +(outletPositionData?.hourlyCharge ?? 0),
                special_hourly_rate: special_hourly_rate
                  ? +special_hourly_rate
                  : +(
                      outletPositionData?.specialHourlyRate ??
                      outletPositionData?.hourlyRate ??
                      hourly_rate
                    ),
                special_hourly_charge: special_hourly_charge
                  ? +special_hourly_charge
                  : +(
                      outletPositionData?.specialHourlyCharge ??
                      outletPositionData?.hourlyCharge ??
                      hourly_charge
                    ),
                hourly_rate_valid_from: convertDateToOutletMidnight(
                  hourly_rate_valid_from,
                  outletDetails?.timezone,
                ),
                hourly_charge_valid_from: convertDateToOutletMidnight(
                  hourly_charge_valid_from,
                  outletDetails?.timezone,
                ),
                special_hourly_rate_valid_from: convertDateToOutletMidnight(
                  special_hourly_rate_valid_from,
                  outletDetails?.timezone,
                ),
                special_hourly_charge_valid_from: convertDateToOutletMidnight(
                  special_hourly_charge_valid_from,
                  outletDetails?.timezone,
                ),
              },
            ],
          },
        });
      }}
      schema={createManagePositionsSchema(isEdit)}
      className="mt-2"
    >
      {({ register, control, watch, formState: { errors, isDirty } }) => {
        const formValues = watch();

        return (
          <>
            <div className="grid grid-cols-2 gap-x-3">
              <div>
                <Input
                  type="text"
                  label="New hourly rate"
                  error={errors.hourly_rate}
                  registration={register('hourly_rate')}
                  placeholder="Enter hourly rate"
                  startIcon={
                    <DollarSign strokeWidth={1.5} className="size-5" />
                  }
                />
                {!outletPositionData?.isCreatingNewPosition && (
                  <span className="text-success font-lexend">
                    Current hourly rate:{' '}
                    {formatCurrency(outletPositionData?.hourlyRate || 0)}
                  </span>
                )}
              </div>

              <Controller
                control={control}
                name="hourly_rate_valid_from"
                render={({ field }) => (
                  <SingleDatePicker
                    label="Valid from"
                    minDate={new Date()}
                    placeholder="Valid from"
                    initialDate={field.value}
                    error={errors.hourly_rate_valid_from}
                    onSubmitDate={(date) => {
                      field.onChange(date);
                    }}
                    onClearDate={() => {
                      field.onChange('');
                    }}
                    isDisabled={!isEdit || (isEdit && !formValues.hourly_rate)}
                    className="py-[12px]"
                  />
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-x-3">
              <div>
                <Input
                  type="text"
                  label="New special hourly rate"
                  error={errors.special_hourly_rate}
                  registration={register('special_hourly_rate')}
                  placeholder="Enter special hourly rate"
                  startIcon={
                    <DollarSign strokeWidth={1.5} className="size-5" />
                  }
                />
                {!outletPositionData?.isCreatingNewPosition && (
                  <span className="text-success font-lexend">
                    Current special rate:{' '}
                    {formatCurrency(outletPositionData?.specialHourlyRate || 0)}
                  </span>
                )}
              </div>

              <Controller
                control={control}
                name="special_hourly_rate_valid_from"
                render={({ field }) => (
                  <SingleDatePicker
                    label="Valid from"
                    minDate={new Date()}
                    placeholder="Valid from"
                    initialDate={field.value}
                    error={errors.special_hourly_rate_valid_from}
                    onSubmitDate={(date) => {
                      field.onChange(date);
                    }}
                    onClearDate={() => {
                      field.onChange('');
                    }}
                    isDisabled={
                      !isEdit || (isEdit && !formValues.special_hourly_rate)
                    }
                    className="py-[12px]"
                  />
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-x-3">
              <div>
                <Input
                  type="text"
                  label="New hourly charge"
                  error={errors.hourly_charge}
                  registration={register('hourly_charge')}
                  placeholder="Enter hourly charge"
                  startIcon={
                    <DollarSign strokeWidth={1.5} className="size-5" />
                  }
                />
                {!outletPositionData?.isCreatingNewPosition && (
                  <span className="text-success font-lexend">
                    Current hourly charge:{' '}
                    {formatCurrency(outletPositionData?.hourlyCharge || 0)}
                  </span>
                )}
              </div>

              <Controller
                control={control}
                name="hourly_charge_valid_from"
                render={({ field }) => (
                  <SingleDatePicker
                    label="Valid from"
                    minDate={new Date()}
                    placeholder="Valid from"
                    initialDate={field.value}
                    error={errors.hourly_charge_valid_from}
                    onSubmitDate={(date) => {
                      field.onChange(date);
                    }}
                    onClearDate={() => {
                      field.onChange('');
                    }}
                    isDisabled={
                      !isEdit || (isEdit && !formValues.hourly_charge)
                    }
                    className="py-[12px]"
                  />
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-x-3">
              <div>
                <Input
                  type="text"
                  label="New special hourly charge"
                  error={errors.special_hourly_charge}
                  registration={register('special_hourly_charge')}
                  placeholder="Enter special hourly charge"
                  startIcon={
                    <DollarSign strokeWidth={1.5} className="size-5" />
                  }
                />
                {!outletPositionData?.isCreatingNewPosition && (
                  <span className="text-success font-lexend">
                    Current special charge:{' '}
                    {formatCurrency(
                      outletPositionData?.specialHourlyCharge || 0,
                    )}
                  </span>
                )}
              </div>

              <Controller
                control={control}
                name="special_hourly_charge_valid_from"
                render={({ field }) => (
                  <SingleDatePicker
                    label="Valid from"
                    minDate={new Date()}
                    placeholder="Valid from"
                    initialDate={field.value}
                    error={errors.special_hourly_charge_valid_from}
                    onSubmitDate={(date) => {
                      field.onChange(date);
                    }}
                    onClearDate={() => {
                      field.onChange('');
                    }}
                    isDisabled={
                      !isEdit || (isEdit && !formValues.special_hourly_charge)
                    }
                    className="py-[12px]"
                  />
                )}
              />
            </div>

            <div className="mt-2 flex items-center gap-x-3 rounded-md bg-secondary p-3">
              <div className="mt-1 md:mt-0">
                <Info
                  className="size-6 text-secondary-foreground"
                  strokeWidth={1.5}
                />
              </div>
              <div className="space-y-2">
                <p className="font-lexend text-secondary-foreground">
                  The special charge and rate will be the same as the regular
                  ones if not specified.
                </p>
              </div>
            </div>

            <div className="flex gap-x-4 justify-end">
              <Button
                type="button"
                variant="outline"
                disabled={isPending}
                onClick={() => handleToggleModal('outletPositionsManagement')}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                isLoading={isPending}
                disabled={isPending || (isEdit && !isDirty)}
              >
                Confirm
              </Button>
            </div>
          </>
        );
      }}
    </Form>
  );
}
