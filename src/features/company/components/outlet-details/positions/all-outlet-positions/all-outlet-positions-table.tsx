import {
  getCoreRowModel,
  getPaginationRowModel,
  type PaginationState,
  useReactTable,
} from '@tanstack/react-table';
import { memo, useMemo } from 'react';

import type { IPosition } from '@/api/crm/dto/base-dto';
import type { IGetPositionsResponse } from '@/api/members/dto/members-dto';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTable } from '@/components/ui/table';
import { Pagination } from '@/components/ui/table/pagination';
import { allOutletPositionsTableColumns } from '@/features/company/components/outlet-details/positions/all-outlet-positions/all-outlet-positions-table-columns';

type AllOutletPositionsTableProps = {
  data: IGetPositionsResponse | undefined;
  isLoading: boolean;
  customPositionsIds: Set<number>;
  pagination: PaginationState;
  onPaginationChange: (pagination: PaginationState) => void;
};

export function AllOutletPositionsTableComponent({
  isLoading,
  data,
  pagination,
  onPaginationChange,
  customPositionsIds,
}: AllOutletPositionsTableProps) {
  const tableData = useMemo(
    () => (isLoading ? Array(10).fill({}) : (data?.positions ?? [])),
    [isLoading, data?.positions],
  ) as IPosition[];

  const tableColumns = useMemo(
    () =>
      isLoading
        ? allOutletPositionsTableColumns.map((column) => ({
            ...column,
            cell: () => <Skeleton className="h-4 w-full" />,
          }))
        : allOutletPositionsTableColumns,
    [isLoading],
  );

  const table = useReactTable<IPosition>({
    data: tableData,
    columns: tableColumns,
    getCoreRowModel: getCoreRowModel(),
    manualFiltering: true,
    manualSorting: true,
    pageCount: data?.total_pages,
    onPaginationChange: (updater) => {
      if (typeof updater !== 'function') return;
      const newPageInfo = updater(pagination);
      onPaginationChange(newPageInfo);
    },
    getPaginationRowModel: getPaginationRowModel(),
    manualPagination: true,
    state: {
      pagination,
    },
    meta: {
      customPositionsIds,
    },
  });

  return (
    <>
      <DataTable table={table} />
      {!!data?.total_pages && <Pagination table={table} />}
    </>
  );
}

export const AllOutletPositionsTable = memo(AllOutletPositionsTableComponent);
