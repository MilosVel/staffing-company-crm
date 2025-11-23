import {
  type PaginationState,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { memo, useMemo } from 'react';

import type { IAgent, IGetAgentsListResponse } from '@/api/agent/dto/agent-dto';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTable } from '@/components/ui/table';
import { Pagination } from '@/components/ui/table/pagination';
import { agentTableColumns } from '@/features/general-settings/roles-and-permissions/components/agents-table/agents-table-columns';
import { useAuthData } from '@/store';
import { usePermissionsData } from '@/store/permissions/permissions-store';

type AgentsTableProps = {
  data: IGetAgentsListResponse | undefined;
  pagination: PaginationState;
  onPaginationChange: (pagination: PaginationState) => void;
  isLoading: boolean;
};

function AgentsTableComponent({
  data,
  pagination,
  onPaginationChange,
  isLoading,
}: AgentsTableProps) {
  const { agentId } = useAuthData();
  const { permissions } = usePermissionsData();

  const tableData = useMemo(
    () => (isLoading ? Array(10).fill({}) : (data?.agents ?? [])),
    [isLoading, data?.agents],
  ) as IAgent[];

  const tableColumns = useMemo(
    () =>
      isLoading
        ? agentTableColumns.map((column) => ({
            ...column,
            cell: () => <Skeleton className="h-4 w-full" />,
          }))
        : agentTableColumns,
    [isLoading],
  );

  const table = useReactTable<IAgent>({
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
        viewPermissions: permissions?.admin?.agent_permissions?.read,
        manage_accounts: permissions?.admin?.agent_manage_accounts?.read,
      },
    },
    meta: {
      currentAgentId: agentId as number,
      permissions: permissions?.admin?.agent,
    },
  });

  return (
    <>
      <DataTable table={table} />
      {!!data?.total_pages && <Pagination table={table} />}
    </>
  );
}

export const AgentsTable = memo(AgentsTableComponent);
