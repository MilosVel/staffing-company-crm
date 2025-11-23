import { createColumnHelper } from '@tanstack/react-table';

import type { IPosition } from '@/api/crm/dto/base-dto';
import { AllOutletPositionsTableActions } from '@/features/company/components/outlet-details/positions/all-outlet-positions/all-outlet-positions-table-actions';

const columnHelper = createColumnHelper<IPosition>();

export const allOutletPositionsTableColumns = [
  columnHelper.accessor('name', {
    header: 'Position Name',
    cell: ({ row }) => row.original.name,
    meta: {
      headerClassName: 'w-[250px] md:w-[350px]',
    },
  }),
  columnHelper.display({
    id: 'actions',
    cell: ({ row, table }) => {
      const isPositionInCustomList =
        !!table.options?.meta?.customPositionsIds?.has(row.original.id);

      return (
        <AllOutletPositionsTableActions
          positionId={row.original.id}
          positionName={row.original.name}
          isPositionInCustomList={isPositionInCustomList}
        />
      );
    },
  }),
];
