import { getCoreRowModel, useReactTable } from '@tanstack/react-table';
import { useMemo } from 'react';

import type { IManageMemberOutletPositionPrice } from '@/api/members/dto/members-dto';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTable } from '@/components/ui/table';
import { memberOutletPositionsTableColumns } from '@/features/members/components/member-details/outlets-positions/member-outlet-positions-table-columns';
import { usePermissionsData } from '@/store';

type MemberOutletPositionsTableProps = {
  data: IManageMemberOutletPositionPrice[] | undefined;
  isLoading: boolean;
};

export function MemberOutletPositionsTable({
  isLoading,
  data,
}: MemberOutletPositionsTableProps) {
  const { permissions } = usePermissionsData();

  const tableData = useMemo(
    () => (isLoading ? Array(10).fill({}) : (data ?? [])),
    [isLoading, data],
  ) as IManageMemberOutletPositionPrice[];

  const tableColumns = useMemo(
    () =>
      isLoading
        ? memberOutletPositionsTableColumns.map((column) => ({
            ...column,
            cell: () => <Skeleton className="h-4 w-full" />,
          }))
        : memberOutletPositionsTableColumns,
    [isLoading],
  );

  const table = useReactTable<IManageMemberOutletPositionPrice>({
    data: tableData,
    columns: tableColumns,
    getCoreRowModel: getCoreRowModel(),
    meta: {
      permissions: permissions?.client_member?.outlet_position_assignment,
    },
  });

  return <DataTable table={table} noResultsInfo="There is no specific rate." />;
}
