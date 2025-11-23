import {
  type PaginationState,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { memo, useMemo } from 'react';

import type { IPosition } from '@/api/crm/dto/base-dto';
import type { IPositionsListResponse } from '@/api/members/dto/members-dto';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTable } from '@/components/ui/table';
import { Pagination } from '@/components/ui/table/pagination';
import { usePermissionsData } from '@/store/permissions/permissions-store';

import { positionsTableColumns } from './positions-table-columns';

type PositionsTableProps = {
  data: IPositionsListResponse | undefined;
  pagination: PaginationState;
  onPaginationChange: (pagination: PaginationState) => void;
  isLoading: boolean;
};

function PositionsTableComponent({
  isLoading,
  data,
  pagination,
  onPaginationChange,
}: PositionsTableProps) {
  const { permissions } = usePermissionsData();
  const tableData = useMemo(
    () => (isLoading ? Array(10).fill({}) : (data?.positions ?? [])),
    [isLoading, data?.positions],
  ) as IPosition[];

  const tableColumns = useMemo(
    () =>
      isLoading
        ? positionsTableColumns.map((column) => ({
            ...column,
            cell: () => <Skeleton className="h-4 w-full" />,
          }))
        : positionsTableColumns,
    [isLoading],
  );

  const table = useReactTable<IPosition>({
    data: tableData,
    columns: tableColumns,
    pageCount: data?.total_pages,
    onPaginationChange: (updater) => {
      if (typeof updater !== 'function') return;
      const newPageInfo = updater(pagination);
      onPaginationChange(newPageInfo);
    },
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    manualPagination: true,
    manualFiltering: true,
    manualSorting: true,
    state: {
      pagination,
    },
    meta: {
      permissions: permissions?.admin?.position_management,
    },
  });

  return (
    <>
      <DataTable table={table} />
      {!!data?.total_pages && <Pagination table={table} />}
    </>
  );
}

export const PositionsTable = memo(PositionsTableComponent);
