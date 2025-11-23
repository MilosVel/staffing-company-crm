import { SquareM } from 'lucide-react';
import { toast } from 'sonner';
import { z } from 'zod';

import type { IManageShiftSettings } from '@/api/crm/dto/shifts-dto';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form, Input } from '@/components/ui/form';
import { useManageShiftConfiguration } from '@/features/general-settings/shifts-settings/api/mutation/use-manage-shift-configuration';
import { useDisclosure } from '@/hooks';

const geofenceClockoutDistanceSchema = z.object({
  geofence_clockout_distnance: z
    .string()
    .trim()
    .refine((val) => val !== '', {
      error: 'Geofence clockok out distance is required',
    })
    .refine((val) => !isNaN(Number(val)) && /^\d+$/.test(val), {
      error: 'Only whole numbers are allowed',
    })
    .transform((val) => Number(parseInt(val, 10))),
});

type GeofenceClockoutDistanceProps = {
  triggerButton: React.ReactElement;
  shiftsSettingsData: IManageShiftSettings;
};

export function GeofenceClockoutDistance({
  triggerButton,
  shiftsSettingsData,
}: GeofenceClockoutDistanceProps) {
  const { toggle, isOpen } = useDisclosure();

  const { mutate, isPending } = useManageShiftConfiguration({
    onSuccess: toggle,
  });

  const geofenceClockoutDistanceForm = (
    <Form
      options={{
        mode: 'all',
        reValidateMode: 'onChange',
        defaultValues: {
          geofence_clockout_distnance: String(
            shiftsSettingsData.clock_out_enabled_outside_geofence_in_meters,
          ),
        },
      }}
      onSubmit={({ geofence_clockout_distnance }) => {
        const geofenceClockOutDistanceInMeters = +geofence_clockout_distnance;
        mutate(
          {
            ...shiftsSettingsData,
            clock_out_enabled_outside_geofence_in_meters:
              geofenceClockOutDistanceInMeters,
          },
          {
            onSuccess: () =>
              toast.success('Geofence clock-out distance updated'),
          },
        );
      }}
      schema={geofenceClockoutDistanceSchema}
      className="mt-2"
    >
      {({ register, formState: { errors, isDirty } }) => {
        return (
          <>
            <Input
              id="geofence_clockout_distnance"
              label="Geofence clockout distance in meters"
              type="text"
              registration={register('geofence_clockout_distnance')}
              placeholder="Enter geofence clockout distance"
              className="h-auto py-[12px]"
              endIcon={<SquareM strokeWidth={1.5} className="size-4" />}
              error={errors.geofence_clockout_distnance}
            />
            <div className="flex gap-x-4 justify-end">
              <Button
                variant="outline"
                disabled={isPending}
                type="button"
                onClick={toggle}
              >
                Cancel
              </Button>
              <Button
                isLoading={isPending}
                disabled={isPending || !isDirty}
                type="submit"
              >
                Confirm
              </Button>
            </div>
          </>
        );
      }}
    </Form>
  );
  return (
    <CommonDialog
      title="Update geofence clockout distance"
      triggerButton={triggerButton}
      isOpen={isOpen}
      onOpenChange={toggle}
      content={geofenceClockoutDistanceForm}
    />
  );
}
