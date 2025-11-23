import { ContentLayout } from '@/components/layouts/content-layout';
import { useGetMembersList } from '@/features/members/api/queries/use-get-members';
import { MembersFilters } from '@/features/members/components/members-filters';
import { MembersTable } from '@/features/members/components/members-table';
import { MEMBERS_INITIAL_FILTERS } from '@/features/members/config';
import { useFilters } from '@/hooks';
import { SESSION_STORAGE_KEYS } from '@/shared/constants';

export function MembersRoute() {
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
    initialFilters: MEMBERS_INITIAL_FILTERS,
    storageKey: SESSION_STORAGE_KEYS.MEMBERS,
  });

  const { data: membersList, isFetching } = useGetMembersList({
    filters: activeFilters,
  });

  return (
    <ContentLayout routeTitle="Members">
      <div className="bg-card border rounded-md py-6">
        <MembersFilters
          filterForm={filterForm}
          onFilterSubmit={onFilterSubmit}
          onFilterChange={onFilterChange}
          onFilterRemove={onFilterRemove}
          isFilterActive={isFilterActive}
          onFilterReset={onFilterReset}
          onSearchSubmit={onSearchSubmit}
          onSearchClear={onSearchClear}
        />

        <MembersTable
          isLoading={isFetching}
          data={membersList}
          pagination={pagination}
          onPaginationChange={onPaginationChange}
        />
      </div>
    </ContentLayout>
  );
}
