import { createColumnHelper } from '@tanstack/react-table';
import { Pencil, Trash2 } from 'lucide-react';

import type { IAgent } from '@/api/agent/dto/agent-dto';
import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { Button } from '@/components/ui/button';
import { AgentStatusBadge } from '@/features/general-settings/roles-and-permissions/components/agents-table/agent-status-badge';
import { ViewAgentPermissions } from '@/features/general-settings/roles-and-permissions/components/agents-table/view-agent-permissions';
import { DeleteAgentForm } from '@/features/general-settings/roles-and-permissions/components/delete-agent/delete-agent-form';
import { ManageAgentAccountForm } from '@/features/general-settings/roles-and-permissions/components/manage-agent-account/manage-agent-account';
import { UpdateAgentForm } from '@/features/general-settings/roles-and-permissions/components/update-agent/update-agent-form';
import { formatISOString } from '@/utils/format-date';

const columnHelper = createColumnHelper<IAgent>();

export const agentTableColumns = [
  columnHelper.accessor('id', {
    id: 'agentId',
    header: 'Agent ID',
    cell: ({ row }) => <p>{row.original.id}</p>,
    enableSorting: false,
  }),
  columnHelper.accessor('full_name', {
    id: 'fullName',
    header: 'Agent name',
    cell: ({ row }) => <p>{row.original.full_name}</p>,
    enableSorting: false,
  }),
  columnHelper.accessor('user.email', {
    id: 'email',
    header: 'Email address',
    cell: ({ row }) => <p>{row.original.user.email}</p>,
  }),
  columnHelper.accessor('role.name', {
    id: 'roleName',
    header: 'Role',
    cell: ({ row }) => <p>{row.original.role.name}</p>,
  }),
  columnHelper.accessor('created_at', {
    id: 'createdAt',
    header: 'Created at',
    cell: ({ row }) => (
      <p>
        {formatISOString({
          date: row.original.created_at,
          formatOption: 'MM/dd/yyyy',
        })}
      </p>
    ),
  }),
  columnHelper.display({
    id: 'viewPermissions',
    header: 'Permissions',
    cell: ({ row }) => (
      <ViewAgentPermissions
        agentId={row.original.id}
        agentName={row.original.full_name}
        agentRole={row.original.role.name}
        triggerButton={
          <Button variant="link" className="p-0 hover:bg-transparent">
            View permissions
          </Button>
        }
      />
    ),
  }),
  columnHelper.accessor('status', {
    id: 'status',
    header: 'Profile status',
    cell: ({ row }) => {
      return <AgentStatusBadge agentStatus={row.original.status || ''} />;
    },
  }),
  columnHelper.display({
    id: 'manage_accounts',
    header: 'Manage Accounts',
    cell: ({ row }) => (
      <ManageAgentAccountForm
        agent={row.original}
        triggerButton={
          <Button variant="link" className="p-0 hover:bg-transparent">
            Manage Account
          </Button>
        }
      />
    ),
  }),
  columnHelper.display({
    id: 'actions',
    cell: ({
      row,
      table: {
        options: { meta },
      },
    }) => {
      const isCurrentAgentInList = meta?.currentAgentId === row.original.id;
      return (
        <div className="flex items-center gap-x-4">
          <WithContentPolicyGuard isPolicyValid={meta?.permissions?.write}>
            <UpdateAgentForm
              agent={row.original}
              triggerButton={
                <Button
                  variant="outline"
                  size="icon"
                  className="bg-transparent size-7"
                  disabled={isCurrentAgentInList}
                >
                  <Pencil className="size-4" strokeWidth={1.5} />
                </Button>
              }
            />
          </WithContentPolicyGuard>

          <WithContentPolicyGuard isPolicyValid={meta?.permissions?.delete}>
            <DeleteAgentForm
              agentId={row.original.id}
              agentName={row.original.full_name}
              triggerButton={
                <Button
                  variant="outline"
                  size="icon"
                  className="bg-transparent size-7"
                  disabled={isCurrentAgentInList}
                >
                  <Trash2 className="size-4" strokeWidth={1.5} />
                </Button>
              }
            />
          </WithContentPolicyGuard>
        </div>
      );
    },
  }),
];
