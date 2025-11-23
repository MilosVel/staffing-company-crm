import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form, Input } from '@/components/ui/form';
import { useCreatePosition } from '@/features/general-settings/positions/api/mutations';
import { useDisclosure } from '@/hooks';

const createPositionSchema = z.object({
  name: z
    .string()
    .min(1, 'Position name is required')
    .transform((val) => val.trim().replace(/\s+/g, ' '))
    .refine((val) => val.length > 0, 'Position name cannot be empty')
    .refine(
      (val) => /[a-zA-Z0-9]/.test(val),
      'Position name must contain at least one letter or number',
    ),
});

type CreatePositionFormProps = {
  triggerButton: React.ReactElement;
};

export function CreatePositionForm({ triggerButton }: CreatePositionFormProps) {
  const { toggle, isOpen } = useDisclosure();

  const { mutate, isPending } = useCreatePosition({
    onSuccess: toggle,
  });

  const createPositionForm = (
    <Form
      onSubmit={({ name }) => {
        mutate({ id: null, name });
      }}
      schema={createPositionSchema}
      className="mt-2"
      options={{
        defaultValues: {
          name: '',
        },
      }}
    >
      {({ register, formState: { errors } }) => {
        return (
          <>
            <Input
              type="text"
              label="Position name"
              error={errors.name}
              registration={register('name')}
              placeholder="Enter position name"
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
              <Button isLoading={isPending} disabled={isPending} type="submit">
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
      title="Add position"
      triggerButton={triggerButton}
      isOpen={isOpen}
      onOpenChange={toggle}
      content={createPositionForm}
    />
  );
}
