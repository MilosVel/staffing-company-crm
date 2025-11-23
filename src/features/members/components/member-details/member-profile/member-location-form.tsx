import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form, Input } from '@/components/ui/form';
import { Select } from '@/components/ui/form/select';
import { useEditMemberLocation } from '@/features/members/api/mutations/profile/use-edit-member-location';
import { getMemberCountriesOptions } from '@/features/members/config';
import { useDisclosure } from '@/hooks';

const MEMBER_COUNTRIES_OPTIONS = getMemberCountriesOptions();

const COUNTRY_VALUES = new Set<string>(
  MEMBER_COUNTRIES_OPTIONS.map((o) => o.value),
);

const memberLocationSchema = z.object({
  country: z
    .string()
    .trim()
    .min(1, { message: 'Country is required' })
    .refine((v) => COUNTRY_VALUES.has(v), { message: 'Invalid country' }),
  zip: z
    .string()
    .trim()
    .refine((val) => val !== '', {
      error: 'Zip code is required',
    })
    .refine((val) => !isNaN(Number(val)) && /^\d+$/.test(val), {
      error: 'ZIP code must contain only numbers',
    })
    .refine((val) => /^\d{5}$/.test(val), {
      error: 'ZIP code must be exactly 5 digits',
    }),
});

type MemberLocationFormProps = {
  triggerButton: React.ReactElement;
  zipCode: string;
  country: string;
  memberId: number;
};

export function MemberLocationForm({
  triggerButton,
  zipCode,
  country,
  memberId,
}: MemberLocationFormProps) {
  const { toggle, isOpen } = useDisclosure();

  const { mutate, isPending } = useEditMemberLocation({
    onSuccess: toggle,
  });

  const memberLocationForm = (
    <Form
      options={{
        mode: 'all',
        reValidateMode: 'onChange',
        defaultValues: {
          zip: zipCode,
          country,
        },
      }}
      onSubmit={({ zip, country }) => {
        mutate({
          zip,
          country,
          member_id: memberId,
        });
      }}
      schema={memberLocationSchema}
      className="mt-2"
    >
      {({ register, control, formState: { errors, isDirty } }) => {
        return (
          <>
            <Select
              name="country"
              control={control}
              placeholder="Country"
              options={MEMBER_COUNTRIES_OPTIONS}
              label="Country"
              error={errors.country}
              className="py-[9px]"
            />

            <Input
              id="zip"
              label="Zip Code"
              type="text"
              registration={register('zip')}
              placeholder="Enter ZIP code"
              className="h-auto py-[12px]"
              error={errors.zip}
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
      title="Edit member location"
      triggerButton={triggerButton}
      isOpen={isOpen}
      onOpenChange={toggle}
      content={memberLocationForm}
      className="max-w-md overflow-auto"
    />
  );
}
