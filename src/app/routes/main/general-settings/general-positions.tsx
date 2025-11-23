import { ContentLayout } from '@/components/layouts/content-layout';
import { PositionsFilters } from '@/features/general-settings/positions/components/positions-filters/positions-filters';
import { PositionsTable } from '@/features/general-settings/positions/components/positions-table/positions-table';
import { useFilters } from '@/hooks';
import { useGetGeneralPositionList } from '@/shared/api/queries';
import { GENERAL_POSITIONS_INITIAL_FILTERS } from '@/shared/config';

export function GeneralPositionsRoute() {
  const {
    filterForm,
    activeFilters,
    pagination,
    onPaginationChange,
    onSearchSubmit,
    onSearchClear,
  } = useFilters({
    initialFilters: GENERAL_POSITIONS_INITIAL_FILTERS,
  });

  const { data, isFetching } = useGetGeneralPositionList({
    filters: activeFilters,
  });

  return (
    <ContentLayout className="mx-0 px-0">
      <div className="bg-card border rounded-md py-6">
        <PositionsFilters
          filterForm={filterForm}
          onSearchClear={onSearchClear}
          onSearchSubmit={onSearchSubmit}
        />
        <PositionsTable
          isLoading={isFetching}
          data={data}
          pagination={pagination}
          onPaginationChange={onPaginationChange}
        />
      </div>
    </ContentLayout>
  );
}
