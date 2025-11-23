import {
  type PaginationState,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { memo, useMemo } from 'react';

import type {
  IGetOutletMembersResponse,
  IOutletMember,
  IOutletMemberPosition,
} from '@/api/crm/dto/outlet-dto';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTable } from '@/components/ui/table';
import { Pagination } from '@/components/ui/table/pagination';
import { OutletAssignedMembersEmptyState } from '@/features/company/components/outlet-details/members/outlet-assigned-members-empty-state';
import { outletAssignedMembersTableColumn } from '@/features/company/components/outlet-details/members/outlet-assigned-members-table-columns';

type OutletAssignedMembersTableProps = {
  data: IGetOutletMembersResponse | undefined;
  pagination: PaginationState;
  isLoading: boolean;
  isSearchDirty: boolean;
  onPaginationChange: (pagination: PaginationState) => void;
  handleToggleOutletMemberPosition: (
    position: IOutletMemberPosition,
    memberId: number,
  ) => void;
  handleOpenAddMemberModal: VoidFunction;
};

export function OutletAssignedMembersTableComponent({
  data,
  isLoading,
  isSearchDirty,
  pagination,
  onPaginationChange,
  handleToggleOutletMemberPosition,
  handleOpenAddMemberModal,
}: OutletAssignedMembersTableProps) {
  const tableData = useMemo(
    () =>
      isLoading ? Array(10).fill({}) : (data?.member_outlet_positions ?? []),
    [isLoading, data?.member_outlet_positions],
  ) as IOutletMember[];

  const tableColumns = useMemo(
    () =>
      isLoading
        ? outletAssignedMembersTableColumn.map((column) => ({
            ...column,
            cell: () => <Skeleton className="h-4 w-full" />,
          }))
        : outletAssignedMembersTableColumn,
    [isLoading],
  );

  const table = useReactTable<IOutletMember>({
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
      handleToggleOutletMemberPosition,
    },
  });

  return (
    <>
      <DataTable
        table={table}
        noResultsInfo={
          <OutletAssignedMembersEmptyState
            handleOpenAddMemberModal={handleOpenAddMemberModal}
            isSearchDirty={isSearchDirty}
          />
        }
      />
      {!!data?.total_pages && <Pagination table={table} />}
    </>
  );
}

export const OutletAssignedMembersTable = memo(
  OutletAssignedMembersTableComponent,
);
