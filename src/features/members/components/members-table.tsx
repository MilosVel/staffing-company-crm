import {
  type PaginationState,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { memo, useMemo } from 'react';
import { useNavigate } from 'react-router';

import type { IMember } from '@/api/crm/dto/base-dto';
import type { IMembersListResponse } from '@/api/members/dto/members-dto';
import { appRoutes } from '@/app/config/app-routes';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTable } from '@/components/ui/table';
import { Pagination } from '@/components/ui/table/pagination';
import { membersTableColumns } from '@/features/members/components/members-table-columns';
import { usePermissionsData } from '@/store/permissions/permissions-store';

type MembersTableProps = {
  data: IMembersListResponse | undefined;
  pagination: PaginationState;
  onPaginationChange: (pagination: PaginationState) => void;
  isLoading: boolean;
};

function MembersTableComponent({
  isLoading,
  data,
  pagination,
  onPaginationChange,
}: MembersTableProps) {
  const { permissions } = usePermissionsData();
  const navigate = useNavigate();

  const tableData = useMemo(
    () => (isLoading ? Array(10).fill({}) : (data?.members ?? [])),
    [isLoading, data?.members],
  ) as IMember[];

  const tableColumns = useMemo(
    () =>
      isLoading
        ? membersTableColumns.map((column) => ({
            ...column,
            cell: () => <Skeleton className="h-4 w-full" />,
          }))
        : membersTableColumns,
    [isLoading],
  );

  const table = useReactTable<IMember>({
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
      columnVisibility: {
        actions: permissions?.member?.member_profile?.delete,
      },
    },
  });

  return (
    <>
      <DataTable
        table={table}
        onRowClick={(item) => {
          navigate(appRoutes.main.members.details(item.original.id));
        }}
        className="cursor-pointer"
      />
      {!!data?.total_pages && <Pagination table={table} />}
    </>
  );
}

export const MembersTable = memo(MembersTableComponent);
