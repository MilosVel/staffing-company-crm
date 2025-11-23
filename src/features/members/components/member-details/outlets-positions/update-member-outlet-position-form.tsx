import { DollarSign, Info } from 'lucide-react';
import { Controller } from 'react-hook-form';
import { toast } from 'sonner';

import type { IManageMemberOutletPositionPrice } from '@/api/members/dto/members-dto';
import { Button } from '@/components/ui/button';
import { SingleDatePicker } from '@/components/ui/date-picker';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form, Input } from '@/components/ui/form';
import { useManageMemberOutletPosition } from '@/features/members/api/mutations/rates-and-instant/outlet-position/use-manage-member-outlet-position';
import { useDisclosure } from '@/hooks';
import { formatCurrency } from '@/utils/format-currency';
import {
  convertDateToOutletMidnight,
  normalizeDate,
} from '@/utils/format-date';
import { createManagePositionsSchema } from '@/utils/validators';

const rateValidationSchema = createManagePositionsSchema(true);

type UpdateMemberOutletPositionFormProps = {
  triggerButton: React.ReactElement;
  position: IManageMemberOutletPositionPrice;
};
export function UpdateMemberOutletPositionForm({
  triggerButton,
  position,
}: UpdateMemberOutletPositionFormProps) {
  const { toggle, isOpen } = useDisclosure();
  const { mutate, isPending } = useManageMemberOutletPosition({
    onSuccess: toggle,
  });

  const isFormDisabled = isPending || !position;

  const updateMemberOutletPositionForm = (
    <Form
      onSubmit={({
        hourly_rate,
        special_hourly_rate,
        hourly_charge,
        special_hourly_charge,

        hourly_rate_valid_from,
        hourly_charge_valid_from,
        special_hourly_rate_valid_from,
        special_hourly_charge_valid_from,
      }) => {
        mutate(
          {
            member_id: Number(position.member_id),
            outlet_id: position.outlet_id,
            position_id: position.position_id,

            hourly_rate: hourly_rate ? +hourly_rate : position.hourly_rate,
            hourly_charge: hourly_charge
              ? +hourly_charge
              : position.hourly_charge,

            special_hourly_rate: special_hourly_rate
              ? +special_hourly_rate
              : +(
                  position.special_hourly_rate ??
                  position.hourly_rate ??
                  hourly_rate
                ),

            special_hourly_charge: special_hourly_charge
              ? +special_hourly_charge
              : +(
                  position.special_hourly_charge ??
                  position.hourly_charge ??
                  hourly_charge
                ),

            hourly_rate_valid_from: convertDateToOutletMidnight(
              hourly_rate_valid_from,
              position?.outlet_timezone,
            ),
            hourly_charge_valid_from: convertDateToOutletMidnight(
              hourly_charge_valid_from,
              position?.outlet_timezone,
            ),
            special_hourly_rate_valid_from: convertDateToOutletMidnight(
              special_hourly_rate_valid_from,
              position?.outlet_timezone,
            ),
            special_hourly_charge_valid_from: convertDateToOutletMidnight(
              special_hourly_charge_valid_from,
              position?.outlet_timezone,
            ),
          },
          {
            onSuccess: () => {
              toast.success('Member position updated!');
            },
          },
        );
      }}
      options={{
        defaultValues: {
          outlet: position.outlet_id,
          position: position.position_id,

          hourly_rate: String(
            position.future_hourly_rate || position.hourly_rate || '',
          ),
          special_hourly_rate: String(
            position.future_special_hourly_rate ||
              position.special_hourly_rate ||
              '',
          ),
          hourly_charge: String(
            position.future_hourly_charge || position.hourly_charge || '',
          ),
          special_hourly_charge: String(
            position.future_special_hourly_charge ||
              position.special_hourly_charge ||
              '',
          ),

          hourly_rate_valid_from: normalizeDate(
            position.future_hourly_rate_valid_from || new Date(),
          ) as Date,
          hourly_charge_valid_from: normalizeDate(
            position.future_hourly_charge_valid_from || new Date(),
          ) as Date,
          special_hourly_rate_valid_from: normalizeDate(
            position.future_special_hourly_rate_valid_from || new Date(),
          ) as Date,
          special_hourly_charge_valid_from: normalizeDate(
            position.future_special_hourly_charge_valid_from || new Date(),
          ) as Date,
        },
      }}
      schema={rateValidationSchema}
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
                  step="0.1"
                  label="Rate"
                  error={errors.hourly_rate}
                  registration={register('hourly_rate')}
                  placeholder="Enter hourly rate"
                  startIcon={
                    <DollarSign strokeWidth={1.5} className="size-5" />
                  }
                />
                {position?.hourly_rate && (
                  <span className="text-success font-lexend">
                    Current hourly rate: {formatCurrency(position?.hourly_rate)}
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
                    isDisabled={!formValues.hourly_rate}
                    className="p-y-[13px]"
                  />
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-x-3">
              <div>
                <Input
                  type="text"
                  step="0.1"
                  label="Special Rate"
                  error={errors.special_hourly_rate}
                  registration={register('special_hourly_rate')}
                  placeholder="Enter special hourly rate"
                  startIcon={
                    <DollarSign strokeWidth={1.5} className="size-5" />
                  }
                />
                {position?.special_hourly_rate && (
                  <span className="text-success font-lexend">
                    Current special rate:{' '}
                    {formatCurrency(position?.special_hourly_rate)}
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
                    isDisabled={!formValues.special_hourly_rate}
                    className="p-y-[13px]"
                  />
                )}
              />
            </div>
            <div className="grid grid-cols-2 gap-x-3">
              <div>
                <Input
                  type="text"
                  step="0.1"
                  label="Hourly charge"
                  error={errors.hourly_charge}
                  registration={register('hourly_charge')}
                  placeholder="Enter hourly charge"
                  startIcon={
                    <DollarSign strokeWidth={1.5} className="size-5" />
                  }
                />
                {position?.hourly_charge && (
                  <span className="text-success font-lexend">
                    Current hourly charge:{' '}
                    {formatCurrency(position?.hourly_charge)}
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
                    isDisabled={!formValues.hourly_charge}
                    className="p-y-[13px]"
                  />
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-x-3">
              <div>
                <Input
                  type="text"
                  step="0.1"
                  label="Special hourly charge"
                  error={errors.special_hourly_charge}
                  registration={register('special_hourly_charge')}
                  placeholder="Enter special hourly charge"
                  startIcon={
                    <DollarSign strokeWidth={1.5} className="size-5" />
                  }
                />

                {position?.special_hourly_charge && (
                  <span className="text-success font-lexend">
                    Current special charge:{' '}
                    {formatCurrency(position?.special_hourly_charge)}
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
                    isDisabled={!formValues.special_hourly_charge}
                    className="p-y-[13px]"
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
                variant="outline"
                disabled={isFormDisabled}
                type="button"
                onClick={toggle}
              >
                Cancel
              </Button>
              <Button
                isLoading={isFormDisabled}
                disabled={isFormDisabled || !isDirty}
                type="submit"
              >
                Save
              </Button>
            </div>
          </>
        );
      }}
    </Form>
  );
  return (
    <CommonDialog
      title="Change Rates for Member on Outlet Position"
      triggerButton={triggerButton}
      isOpen={isOpen}
      onOpenChange={toggle}
      content={updateMemberOutletPositionForm}
      className="max-w-xl"
    />
  );
}
