import {
  type PaginationState,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { useMemo } from 'react';

import type {
  IMemberSpecialPrice,
  IMemberSpecialPricesHistoryResponse,
} from '@/api/members/dto/members-dto';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTable } from '@/components/ui/table';
import { Pagination } from '@/components/ui/table/pagination';
import { memberSpecialHistoryPriceTableColumns } from '@/features/members/components/member-details/rates-and-instant/member-special-history-prices-table-columns';

type MemberSpecialHistoryPricesTableProps = {
  data: IMemberSpecialPricesHistoryResponse | undefined;
  isLoading: boolean;
  pagination: PaginationState;
  onPaginationChange: (pagination: PaginationState) => void;
};

export function MemberSpecialHistoryPricesTable({
  isLoading,
  data,
  pagination,
  onPaginationChange,
}: MemberSpecialHistoryPricesTableProps) {
  const tableData = useMemo(
    () => (isLoading ? Array(10).fill({}) : (data?.special_prices ?? [])),
    [isLoading, data?.special_prices],
  ) as IMemberSpecialPrice[];

  const tableColumns = useMemo(
    () =>
      isLoading
        ? memberSpecialHistoryPriceTableColumns.map((column) => ({
            ...column,
            cell: () => <Skeleton className="h-4 w-full" />,
          }))
        : memberSpecialHistoryPriceTableColumns,
    [isLoading],
  );

  const table = useReactTable<IMemberSpecialPrice>({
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
      <DataTable table={table} noResultsInfo="No special charge history" />
      {!!data?.total_pages && <Pagination table={table} />}
    </>
  );
}
