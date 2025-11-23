import { getCoreRowModel, useReactTable } from '@tanstack/react-table';
import { useMemo } from 'react';
import { useParams } from 'react-router';

import type { IOutletManager } from '@/api/crm/dto/manager-dto';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTable } from '@/components/ui/table';
import { useGetOutletManagers } from '@/features/company/api/queries/outlet/use-get-outlet-managers';
import { managersTableColumns } from '@/features/company/components/outlet-details/general/table/managers-table-columns';
import { usePermissionsData } from '@/store/permissions/permissions-store';

export function OutletManagerTable() {
  const { permissions } = usePermissionsData();
  const { outletId } = useParams();

  const { data: outletManagers, isLoading } = useGetOutletManagers({
    outletId: outletId ?? '',
  });

  const tableData = useMemo(
    () => (isLoading ? Array(10).fill({}) : (outletManagers ?? [])),
    [isLoading, outletManagers],
  ) as IOutletManager[];

  const tableColumns = useMemo(
    () =>
      isLoading
        ? managersTableColumns.map((column) => ({
            ...column,
            cell: () => <Skeleton className="h-4 w-full" />,
          }))
        : managersTableColumns,
    [isLoading],
  );

  const table = useReactTable<IOutletManager>({
    data: tableData,
    columns: tableColumns,
    getCoreRowModel: getCoreRowModel(),
    meta: {
      permissions: permissions?.client?.manager,
      outletId,
    },
  });

  return (
    <DataTable table={table} noResultsInfo="No managers for selected outlet" />
  );
}
