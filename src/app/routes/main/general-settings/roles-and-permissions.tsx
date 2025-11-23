import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { ContentLayout } from '@/components/layouts/content-layout';
import { useGetAgentsList } from '@/features/general-settings/roles-and-permissions/api/queries/agent/use-get-agents';
import { AgentsTableFilters } from '@/features/general-settings/roles-and-permissions/components/agents-filters/agent-filters';
import { AgentsTable } from '@/features/general-settings/roles-and-permissions/components/agents-table/agents-table';
import { RolesList } from '@/features/general-settings/roles-and-permissions/components/roles/roles-list';
import { PERMISSIONS_INITIAL_FILTERS } from '@/features/general-settings/roles-and-permissions/config';
import { useFilters } from '@/hooks';
import { usePermissionsData } from '@/store/permissions/permissions-store';

export function RolesAndPermissionsRoute() {
  const { permissions } = usePermissionsData();

  const {
    isFilterActive,
    activeFilters,
    onFilterChange,
    onFilterSubmit,
    onFilterRemove,
    onFilterReset,
    filterForm,
    pagination,
    onPaginationChange,
    onSearchSubmit,
    onSearchClear,
  } = useFilters({
    initialFilters: PERMISSIONS_INITIAL_FILTERS,
  });

  const { data: agentsList, isFetching } = useGetAgentsList({
    filters: activeFilters,
  });

  return (
    <ContentLayout className="mx-0 px-0">
      <WithContentPolicyGuard isPolicyValid={permissions?.admin?.roles?.read}>
        <RolesList />
      </WithContentPolicyGuard>

      <WithContentPolicyGuard isPolicyValid={permissions?.admin?.agent?.read}>
        <div className="bg-card border rounded-md py-6">
          <AgentsTableFilters
            filterForm={filterForm}
            onFilterSubmit={onFilterSubmit}
            onFilterChange={onFilterChange}
            onFilterRemove={onFilterRemove}
            isFilterActive={isFilterActive}
            onFilterReset={onFilterReset}
            onSearchSubmit={onSearchSubmit}
            onSearchClear={onSearchClear}
          />

          <AgentsTable
            data={agentsList}
            pagination={pagination}
            onPaginationChange={onPaginationChange}
            isLoading={isFetching}
          />
        </div>
      </WithContentPolicyGuard>
    </ContentLayout>
  );
}
