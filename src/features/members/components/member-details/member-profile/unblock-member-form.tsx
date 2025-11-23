import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form, Textarea } from '@/components/ui/form';
import { useUnblockMember } from '@/features/members/api/mutations/profile/use-unblock-member';
import { useDisclosure } from '@/hooks';

type UnblockMemberFormProps = {
  triggerButton: React.ReactElement;
  formTitle: string;
  memberId: number;
};

const unBlockMemberSchema = z.object({
  reason: z.string().min(1, 'Reason is required'),
});

export function UnblockMemberForm({
  triggerButton,
  formTitle,
  memberId,
}: UnblockMemberFormProps) {
  const { toggle, isOpen } = useDisclosure();

  const { mutate, isPending } = useUnblockMember({
    onSuccess: toggle,
  });

  const unBlockMemberForm = (
    <Form
      options={{
        defaultValues: {
          reason: '',
        },
      }}
      onSubmit={({ reason }) => {
        mutate({
          member_id: memberId,
          reason,
        });
      }}
      schema={unBlockMemberSchema}
      className="mt-2"
    >
      {({ register, formState: { errors } }) => {
        return (
          <>
            <Textarea
              label="Reason"
              error={errors.reason}
              registration={register('reason')}
              placeholder="Enter reason"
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
      content={unBlockMemberForm}
      className="max-w-lg"
    />
  );
}
