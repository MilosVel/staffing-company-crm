import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form, Textarea } from '@/components/ui/form';
import { Select } from '@/components/ui/form/select';
import { useBlockMember } from '@/features/members/api/mutations/profile/use-block-member';
import { useSelectOptionsForBlockingMember } from '@/features/members/hooks';
import { useDisclosure } from '@/hooks';

type BlockMemberFormProps = {
  triggerButton: React.ReactElement;
  formTitle: string;
  memberId: number;
};

const blockMemberSchema = z.object({
  description: z.string().min(1, 'Description is required'),
  reason_id: z.string().min(1, 'Reason is required'),
});

export function BlockMemberForm({
  triggerButton,
  formTitle,
  memberId,
}: BlockMemberFormProps) {
  const { toggle, isOpen } = useDisclosure();

  const { mutate, isPending } = useBlockMember({
    onSuccess: toggle,
  });

  const { optionsForBlockingMember } = useSelectOptionsForBlockingMember();
  const blockMemberForm = (
    <Form
      options={{
        defaultValues: {
          reason_id: '',
          description: '',
        },
      }}
      onSubmit={({ reason_id, description }) => {
        console.log(
          'Reason will be implemented in the future version',
          reason_id,
        );
        mutate({
          member_id: memberId,
          reason: description,
        });
      }}
      schema={blockMemberSchema}
      className="mt-2"
    >
      {({ register, control, formState: { errors } }) => {
        return (
          <>
            <Select
              name="reason_id"
              control={control}
              placeholder="Select reason"
              options={optionsForBlockingMember}
              label="Reason"
              error={errors.reason_id}
              className="py-[9px]"
            />

            <Textarea
              label="Description"
              error={errors.description}
              registration={register('description')}
              placeholder="Enter description"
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
                disabled={isPending}
                type="submit"
                variant="destructive"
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
      title={formTitle}
      triggerButton={triggerButton}
      isOpen={isOpen}
      onOpenChange={toggle}
      content={blockMemberForm}
      className="max-w-lg"
    />
  );
}
