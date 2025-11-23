import {
  getCoreRowModel,
  getPaginationRowModel,
  type PaginationState,
  useReactTable,
} from '@tanstack/react-table';
import { memo, useMemo } from 'react';

import type {
  IGetOutletPositionsResponse,
  IOutletPosition,
} from '@/api/crm/dto/outlet-dto';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTable } from '@/components/ui/table';
import { Pagination } from '@/components/ui/table/pagination';
import { customPositionsTableColumns } from '@/features/company/components/outlet-details/positions/custom-positions/custom-positions-table-columns';
import { usePermissionsData } from '@/store';

type CustomPositionsTableProps = {
  data: IGetOutletPositionsResponse | undefined;
  isLoading: boolean;
  outletTimezone: string;
  pagination: PaginationState;
  onPaginationChange: (pagination: PaginationState) => void;
};

function CustomPositionsTableComponent({
  isLoading,
  data,
  outletTimezone,
  pagination,
  onPaginationChange,
}: CustomPositionsTableProps) {
  const { permissions } = usePermissionsData();

  const tableData = useMemo(
    () => (isLoading ? Array(10).fill({}) : (data?.outlet_positions ?? [])),
    [isLoading, data?.outlet_positions],
  ) as IOutletPosition[];

  const tableColumns = useMemo(
    () =>
      isLoading
        ? customPositionsTableColumns.map((column) => ({
            ...column,
            cell: () => <Skeleton className="h-4 w-full" />,
          }))
        : customPositionsTableColumns,
    [isLoading],
  );

  const table = useReactTable<IOutletPosition>({
    data: tableData,
    columns: tableColumns,
    getCoreRowModel: getCoreRowModel(),
    pageCount: data?.total_pages,
    onPaginationChange: (updater) => {
      if (typeof updater !== 'function') return;
      const newPageInfo = updater(pagination);
      onPaginationChange(newPageInfo);
    },
    getPaginationRowModel: getPaginationRowModel(),
    manualPagination: true,
    manualFiltering: true,
    manualSorting: true,
    state: {
      pagination,
    },
    meta: {
      outletTimezone,
      permissions: permissions?.client?.outlet_position,
    },
  });

  return (
    <>
      <DataTable table={table} noResultsInfo="No positions in custom list" />
      {!!data?.total_pages && <Pagination table={table} />}
    </>
  );
}

export const CustomPositionsTable = memo(CustomPositionsTableComponent);
