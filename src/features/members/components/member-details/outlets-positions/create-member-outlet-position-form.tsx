import { DollarSign, Info } from 'lucide-react';
import { Controller } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

import type { IOutlet } from '@/api/crm/dto/base-dto';
import { Button } from '@/components/ui/button';
import { SingleDatePicker } from '@/components/ui/date-picker';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form, Input } from '@/components/ui/form';
import { Select } from '@/components/ui/form/select';
import { useManageMemberOutletPosition } from '@/features/members/api/mutations/rates-and-instant/outlet-position/use-manage-member-outlet-position';
import { useGetMemberOutletsSelectOptions } from '@/features/members/hooks';
import { useDisclosure } from '@/hooks';
import type { SelectOption } from '@/types';
import { convertDateToOutletMidnight } from '@/utils/format-date';
import { createManagePositionsSchema } from '@/utils/validators';

const rateValidationSchema = createManagePositionsSchema();

const createMemberOutletPositionFormSchema = rateValidationSchema.safeExtend({
  outlet: z.string().min(1, { error: 'Outlet is required' }),
  position: z.string().min(1, { error: 'Position is required' }),
});

type CreateMemberOutletPositionFormProps = {
  triggerButton: React.ReactElement;
  memberId: string;
  memberOutlets: IOutlet[];
  selectedOutletId: string;
  setSelectedOutletId: (outletId: string) => void;
  memberOutletPositionsSelectOptions: SelectOption[];
};
export function CreateMemberOutletPositionForm({
  triggerButton,
  memberId,
  memberOutlets,
  selectedOutletId,
  setSelectedOutletId,
  memberOutletPositionsSelectOptions,
}: CreateMemberOutletPositionFormProps) {
  const { toggle, isOpen } = useDisclosure();

  const { memberOutletsSelectOptions } =
    useGetMemberOutletsSelectOptions(memberOutlets);

  const selectedOutlet = memberOutlets.find(
    (outlet) => outlet.id === Number(selectedOutletId),
  );

  const { mutate, isPending } = useManageMemberOutletPosition({
    onSuccess: toggle,
  });

  const isFormDisabled = isPending || !selectedOutlet;

  const createMemberOutletPositionForm = (
    <Form
      onSubmit={({
        outlet,
        position,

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
            member_id: Number(memberId),
            outlet_id: +outlet,
            position_id: +position,

            hourly_rate: +hourly_rate,
            hourly_charge: +hourly_charge,
            special_hourly_rate: special_hourly_rate
              ? +special_hourly_rate
              : +hourly_rate,
            special_hourly_charge: special_hourly_charge
              ? +special_hourly_charge
              : +hourly_charge,

            hourly_rate_valid_from: convertDateToOutletMidnight(
              hourly_rate_valid_from,
              selectedOutlet?.timezone,
            ),
            hourly_charge_valid_from: convertDateToOutletMidnight(
              hourly_charge_valid_from,
              selectedOutlet?.timezone,
            ),
            special_hourly_rate_valid_from: convertDateToOutletMidnight(
              special_hourly_rate_valid_from,
              selectedOutlet?.timezone,
            ),
            special_hourly_charge_valid_from: convertDateToOutletMidnight(
              special_hourly_charge_valid_from,
              selectedOutlet?.timezone,
            ),
          },
          {
            onSuccess: () => {
              toast.success('New member position added');
            },
          },
        );
      }}
      options={{
        defaultValues: {
          outlet: '',
          position: '',

          hourly_rate: '',
          special_hourly_rate: '',
          hourly_charge: '',
          special_hourly_charge: '',

          hourly_rate_valid_from: new Date(),
          hourly_charge_valid_from: new Date(),
          special_hourly_rate_valid_from: new Date(),
          special_hourly_charge_valid_from: new Date(),
        },
      }}
      schema={createMemberOutletPositionFormSchema}
      className="mt-2"
    >
      {({
        register,
        control,
        reset,
        watch,
        formState: { errors },
        setValue,
      }) => {
        const outletSelected = watch('outlet');

        return (
          <>
            <div className="grid md:grid-cols-2 gap-x-3">
              <Select
                name="outlet"
                control={control}
                placeholder="Select outlet"
                options={memberOutletsSelectOptions}
                label="Outlet"
                error={errors.outlet}
                className="py-[9px]"
                onChange={(selectedOption) => {
                  setSelectedOutletId(selectedOption as string);
                  setValue('position', '');
                }}
                onClear={() => {
                  setSelectedOutletId('');
                  reset();
                }}
              />
              <Select
                name="position"
                control={control}
                placeholder="Select position"
                options={memberOutletPositionsSelectOptions}
                label="Position"
                error={errors.position}
                className="py-[9px]"
                isDisabled={!outletSelected}
              />
            </div>
            <div className="grid grid-cols-2 gap-x-3">
              <Input
                type="text"
                step="0.1"
                label="Rate"
                error={errors.hourly_rate}
                registration={register('hourly_rate')}
                placeholder="Enter hourly rate"
                startIcon={<DollarSign strokeWidth={1.5} className="size-5" />}
              />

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
                    isDisabled={true}
                    className="p-y-[13px]"
                  />
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-x-3">
              <Input
                type="text"
                step="0.1"
                label="Special Rate"
                error={errors.special_hourly_rate}
                registration={register('special_hourly_rate')}
                placeholder="Enter special hourly rate"
                startIcon={<DollarSign strokeWidth={1.5} className="size-5" />}
              />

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
                    isDisabled={true}
                    className="p-y-[13px]"
                  />
                )}
              />
            </div>
            <div className="grid grid-cols-2 gap-x-3">
              <Input
                type="text"
                step="0.1"
                label="Hourly charge"
                error={errors.hourly_charge}
                registration={register('hourly_charge')}
                placeholder="Enter hourly charge"
                startIcon={<DollarSign strokeWidth={1.5} className="size-5" />}
              />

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
                    isDisabled={true}
                    className="p-y-[13px]"
                  />
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-x-3">
              <Input
                type="text"
                step="0.1"
                label="Special hourly charge"
                error={errors.special_hourly_charge}
                registration={register('special_hourly_charge')}
                placeholder="Enter special hourly charge"
                startIcon={<DollarSign strokeWidth={1.5} className="size-5" />}
              />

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
                    isDisabled={true}
                    className="p-y-[13px]"
                  />
                )}
              />
            </div>

            <div className="mt-2 flex items-center gap-x-3 rounded-md bg-secondary p-3">
              <div className="mt-1 md:mt-0">
                <Info
                  className="size-6 text-secondary-foreground shrink-0"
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
              <Button variant="outline" type="button" onClick={toggle}>
                Cancel
              </Button>
              <Button disabled={isFormDisabled} type="submit">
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
      title="Create new Rates for Member on Outlet Position"
      triggerButton={triggerButton}
      isOpen={isOpen}
      onOpenChange={toggle}
      content={createMemberOutletPositionForm}
      className="max-w-xl"
    />
  );
}
