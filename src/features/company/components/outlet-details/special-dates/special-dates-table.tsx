import {
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { memo, useMemo } from 'react';

import { Skeleton } from '@/components/ui/skeleton';
import { DataTable } from '@/components/ui/table';
import type { IFormattedSpecialDate } from '@/features/company/components/outlet-details/types';
import { usePermissionsData } from '@/store/permissions/permissions-store';

import { specialDatesTableColumns } from './special-dates-table-columns';

type SpecialDatesTableProps = {
  data: IFormattedSpecialDate[];
  isLoading: boolean;
};

function SpecialDatesTableComponent({
  isLoading,
  data,
}: SpecialDatesTableProps) {
  const { permissions } = usePermissionsData();

  const tableData = useMemo(
    () => (isLoading ? Array(10).fill({}) : data),
    [isLoading, data],
  );

  const tableColumns = useMemo(
    () =>
      isLoading
        ? specialDatesTableColumns.map((column) => ({
            ...column,
            cell: () => <Skeleton className="h-4 w-full" />,
          }))
        : specialDatesTableColumns,
    [isLoading],
  );

  const table = useReactTable<IFormattedSpecialDate>({
    data: tableData,
    columns: tableColumns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    manualPagination: true,
    manualFiltering: true,
    manualSorting: true,
    state: {
      columnVisibility: {
        actions: permissions?.client?.outlet_special_dates?.delete,
      },
    },
  });

  return <DataTable table={table} noResultsInfo="No special dates" />;
}

export const SpecialDatesTable = memo(SpecialDatesTableComponent);
