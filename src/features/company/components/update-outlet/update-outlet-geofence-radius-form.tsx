import { SquareM } from 'lucide-react';
import { z } from 'zod';

import type { IOutlet } from '@/api/crm/dto/base-dto';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form, Input } from '@/components/ui/form';
import { useUpdateOutlet } from '@/features/company/api/mutations/outlet/use-update-outlet';
import { useDisclosure } from '@/hooks';

const updateOutletGeofenceRadiusSchema = z.object({
  radius: z
    .string()
    .trim()
    .refine((val) => val !== '', {
      error: 'Geofence radius is required',
    })
    .refine((val) => !isNaN(Number(val)) && /^\d+$/.test(val), {
      error: 'Only whole numbers are allowed',
    })
    .transform((val) => Number(parseInt(val, 10))),
});

type UpdateOutletGeofenceFormProps = {
  triggerButton: React.ReactElement;
  outletDetails: IOutlet;
};

export function UpdateOutletGeofenceForm({
  triggerButton,
  outletDetails,
}: UpdateOutletGeofenceFormProps) {
  const { toggle, isOpen } = useDisclosure();

  const { mutate, isPending } = useUpdateOutlet({
    onSuccess: toggle,
  });

  const updateOutletGeofenceRadiusForm = (
    <Form
      options={{
        mode: 'all',
        reValidateMode: 'onChange',
        defaultValues: {
          radius: outletDetails?.geofence_radius_in_meters
            ? String(outletDetails.geofence_radius_in_meters)
            : '',
        },
      }}
      onSubmit={({ radius }) => {
        mutate({
          outletId: outletDetails?.id,
          payload: {
            ...outletDetails,
            geofence_radius_in_meters: +radius,
          },
        });
      }}
      schema={updateOutletGeofenceRadiusSchema}
      className="mt-2"
    >
      {({ register, formState: { errors, isDirty } }) => {
        return (
          <>
            <Input
              id="radius"
              label="Geofence radius in meters"
              type="text"
              registration={register('radius')}
              placeholder="Enter geofence radius"
              className="h-auto py-[12px]"
              endIcon={<SquareM strokeWidth={1.5} className="size-4" />}
              error={errors.radius}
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
      title="Update geofence radius"
      triggerButton={triggerButton}
      isOpen={isOpen}
      onOpenChange={toggle}
      content={updateOutletGeofenceRadiusForm}
      className="max-w-lg"
    />
  );
}
