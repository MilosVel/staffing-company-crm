import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog';
import { useDeleteAgent } from '@/features/general-settings/roles-and-permissions/api/mutations/use-delete-agent';
import { useDisclosure } from '@/hooks';

type DeleteAgentFormProps = {
  agentId: number;
  agentName: string;
  triggerButton: React.ReactNode;
};

export const DeleteAgentForm = ({
  agentId,
  agentName,
  triggerButton,
}: DeleteAgentFormProps) => {
  const { isOpen, toggle } = useDisclosure();

  const { mutate, isPending } = useDeleteAgent({
    onSuccess: toggle,
  });

  return (
    <ConfirmationDialog
      isOpen={isOpen}
      onOpenChange={toggle}
      icon="danger"
      title="Delete Agent"
      body={`Are you sure you want to delete ${agentName}?`}
      triggerButton={triggerButton}
      confirmButton={
        <Button
          isLoading={isPending}
          disabled={isPending}
          type="button"
          variant="destructive"
          onClick={() => mutate(agentId)}
        >
          Delete Agent
        </Button>
      }
    />
  );
};
