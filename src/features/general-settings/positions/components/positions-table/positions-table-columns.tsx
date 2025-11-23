import { createColumnHelper } from '@tanstack/react-table';
import { Trash2 } from 'lucide-react';

import type { IPosition } from '@/api/crm/dto/base-dto';
import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { Button } from '@/components/ui/button';
import { DeletePositionForm } from '@/features/general-settings/positions/components/delete-position/delete-position-form';

const columnHelper = createColumnHelper<IPosition>();

export const positionsTableColumns = [
  columnHelper.accessor('name', {
    id: 'positionName',
    header: 'Position Name',
    cell: ({ row }) => {
      return <div className="text-md">{row.original.name}</div>;
    },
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
        <div className="flex justify-end px-4">
          <WithContentPolicyGuard isPolicyValid={meta?.permissions?.delete}>
            <DeletePositionForm
              positionId={row.original.id}
              positionName={row.original.name}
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
        </div>
      );
    },
  }),
];
