import {
  type PaginationState,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { memo, useMemo } from 'react';
import { useNavigate } from 'react-router';

import type { IOutlet } from '@/api/crm/dto/base-dto';
import type { IGetOutletListResponse } from '@/api/crm/dto/outlet-dto';
import { appRoutes } from '@/app/config/app-routes';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTable } from '@/components/ui/table';
import { Pagination } from '@/components/ui/table/pagination';
import { outletTableColumns } from '@/features/company/components/outlets-table/outlets-table-columns';

type OutletsTableProps = {
  data: IGetOutletListResponse | undefined;
  pagination: PaginationState;
  onPaginationChange: (pagination: PaginationState) => void;
  isLoading: boolean;
};

function OutletsTableComponent({
  isLoading,
  data,
  pagination,
  onPaginationChange,
}: OutletsTableProps) {
  const navigate = useNavigate();

  const tableData = useMemo(
    () => (isLoading ? Array(10).fill({}) : (data?.outlets ?? [])),
    [isLoading, data?.outlets],
  ) as IOutlet[];

  const tableColumns = useMemo(
    () =>
      isLoading
        ? outletTableColumns.map((column) => ({
            ...column,
            cell: () => <Skeleton className="h-4 w-full" />,
          }))
        : outletTableColumns,
    [isLoading],
  );

  const table = useReactTable<IOutlet>({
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
  });

  return (
    <>
      <DataTable
        table={table}
        onRowClick={(item) => {
          navigate(appRoutes.main.company.details(item.original.id));
        }}
        className="cursor-pointer"
      />
      {!!data?.total_pages && <Pagination table={table} />}
    </>
  );
}

export const OutletsTable = memo(OutletsTableComponent);
