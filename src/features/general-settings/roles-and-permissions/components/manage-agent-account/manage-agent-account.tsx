import { useState } from 'react';

import type { IAgent } from '@/api/agent/dto/agent-dto';
import type { IOutlet } from '@/api/crm/dto/base-dto';
import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { useDeleteOutletFromAgentAccount } from '@/features/general-settings/roles-and-permissions/api/mutations/manage-agent-account/use-delete-outlet-from-agent-account';
import { useGetAssignedOutletsForAgent } from '@/features/general-settings/roles-and-permissions/api/queries/agent/manage-agent-account/use-get-assigned-outlets-for-agent';
import { AgentOutletsTable } from '@/features/general-settings/roles-and-permissions/components/manage-agent-account/agent-outlets-table';
import { AssignOutletToAgentForm } from '@/features/general-settings/roles-and-permissions/components/manage-agent-account/assign-outlet-to-agent-form';
import { DeleteAgentOutletConfirmation } from '@/features/general-settings/roles-and-permissions/components/manage-agent-account/delete-agent-outlet-confirmation';
import { useDisclosure } from '@/hooks';
import { SESSION_STORAGE_KEYS } from '@/shared/constants';
import { usePermissionsData } from '@/store/permissions/permissions-store';
import { sessionStorageUtils } from '@/utils/session-storage';

type ManageAgentAccountFormProps = {
  triggerButton: React.ReactElement;
  agent: IAgent;
};

export function ManageAgentAccountForm({
  triggerButton,
  agent,
}: ManageAgentAccountFormProps) {
  const { permissions } = usePermissionsData();

  const [outletToDelete, setOutletToDelete] = useState<IOutlet | null>(null);

  const manageAgentModalActions = useDisclosure();
  const deleteModalActions = useDisclosure();

  const { data: outletList } = useGetAssignedOutletsForAgent(agent.id);

  const {
    mutate: handleDeleteOutletFromAgentAccount,
    isPending: isDeletingOutletFormAgentAccount,
  } = useDeleteOutletFromAgentAccount({
    onSuccess: () => {
      const sessionStorageShiftKey = sessionStorageUtils.load(
        SESSION_STORAGE_KEYS.SHIFTS,
        '',
      );

      if (sessionStorageShiftKey) {
        sessionStorageUtils.remove(SESSION_STORAGE_KEYS.SHIFTS_SELECTED_OUTLET);
        sessionStorageUtils.remove(SESSION_STORAGE_KEYS.SHIFTS);
      }

      deleteModalActions.close();
      setOutletToDelete(null);
    },
  });

  const handleOpenDeleteAgentOutletModal = (outlet: IOutlet) => {
    setOutletToDelete(outlet);
    deleteModalActions.open();
  };

  const handleConfirmDeleteOutlet = () => {
    handleDeleteOutletFromAgentAccount({
      outletId: Number(outletToDelete?.id),
      agentId: agent.id,
    });
  };

  return (
    <>
      <CommonDialog
        title={`Manage ${agent?.full_name} accounts`}
        triggerButton={triggerButton}
        isOpen={manageAgentModalActions.isOpen}
        onOpenChange={manageAgentModalActions.toggle}
        content={
          <div>
            <WithContentPolicyGuard
              isPolicyValid={permissions?.admin?.agent_manage_accounts?.write}
            >
              <AssignOutletToAgentForm agentId={agent.id} />
            </WithContentPolicyGuard>

            {!!outletList?.length ? (
              <AgentOutletsTable
                outlets={outletList}
                onDeleteClick={handleOpenDeleteAgentOutletModal}
              />
            ) : (
              <div className="flex flex-col items-center justify-center py-24 text-muted-foreground">
                <p className="text-lg font-medium">No outlets assigned!</p>
                <p className="text-sm">
                  {agent?.full_name} currently does not have an outlet linked to
                  the account.
                </p>
              </div>
            )}
          </div>
        }
        className="max-w-2xl"
        withCloseButton
      />

      <DeleteAgentOutletConfirmation
        outletToDelete={outletToDelete?.name || ''}
        isOpen={deleteModalActions.isOpen}
        onOpenChange={deleteModalActions.toggle}
        onConfirm={handleConfirmDeleteOutlet}
        isLoading={isDeletingOutletFormAgentAccount}
      />
    </>
  );
}
