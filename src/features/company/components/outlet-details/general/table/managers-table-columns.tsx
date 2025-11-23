import { createColumnHelper } from '@tanstack/react-table';
import { Trash2 } from 'lucide-react';

import type { IOutletManager } from '@/api/crm/dto/manager-dto';
import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ManagerStatusBadge } from '@/features/company/components/outlet-details/general/table/manager-status-badge';
import { UnassignManager } from '@/features/company/components/outlet-details/general/unassign-manager';
import { convertUppercaseToCapitalize } from '@/utils/common';
import { removeLeadingOneFromPhone } from '@/utils/format-phone';

const columnHelper = createColumnHelper<IOutletManager>();

export const managersTableColumns = [
  columnHelper.accessor('manager.full_name', {
    id: 'name',
    header: 'Name',
    meta: {
      headerClassName: 'min-w-[140px] md:min-w-auto',
    },
    cell: ({ row }) => (
      <div className="flex items-center">
        <Avatar
          photo={row.original.manager.photo_url}
          placeholderFallback="user"
        />
        <p className="ml-3">{row.original.manager.full_name}</p>
      </div>
    ),
  }),
  columnHelper.accessor('manager.title', {
    id: 'title',
    header: 'Title',
    cell: ({ row }) => <p>{row.original.manager.title}</p>,
  }),
  columnHelper.display({
    id: 'contact',
    header: 'Contact',
    cell: ({ row }) => (
      <div>
        <p>{row.original.manager.user.email}</p>
        <p>{removeLeadingOneFromPhone(row.original.manager.phone_number)}</p>
      </div>
    ),
  }),
  columnHelper.display({
    id: 'type',
    header: 'Type',
    cell: ({ row }) => (
      <p>
        {convertUppercaseToCapitalize(row.original.outlet_manager.contact_type)}
      </p>
    ),
  }),
  columnHelper.display({
    id: 'role',
    header: 'Role',
    cell: ({ row }) => <p>{row.original.outlet_manager.role.name}</p>,
  }),
  columnHelper.display({
    id: 'status',
    header: 'Status',
    cell: ({ row }) => (
      <ManagerStatusBadge managerStatus={row.original.manager.status} />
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
      return (
        <WithContentPolicyGuard isPolicyValid={meta?.permissions?.delete}>
          <UnassignManager
            managerId={row.original.manager.id}
            managerName={row.original.manager.full_name}
            outletId={meta?.outletId || ''}
            triggerButton={
              <Button
                variant="outline"
                size="icon"
                className="bg-transparent size-7"
                type="button"
              >
                <Trash2 className="size-4" strokeWidth={1.5} />
              </Button>
            }
          />
        </WithContentPolicyGuard>
      );
    },
  }),
];
