import { ContentLayout } from '@/components/layouts/content-layout';
import { useGetOutletList } from '@/features/company/api/queries/outlet/use-get-outlets';
import { OutletFilters } from '@/features/company/components/outlet-filters/outlet-filters';
import { OutletsTable } from '@/features/company/components/outlets-table/outlets-table';
import { OUTLET_INITIAL_FILTERS } from '@/features/company/config';
import { useFilters } from '@/hooks';
import { SESSION_STORAGE_KEYS } from '@/shared/constants';

export function CompanyRoute() {
  const {
    isFilterActive,
    activeFilters,
    onFilterChange,
    onFilterRemove,
    onFilterReset,
    filterForm,
    pagination,
    onPaginationChange,
    onSearchSubmit,
    onSearchClear,
  } = useFilters({
    initialFilters: OUTLET_INITIAL_FILTERS,
    storageKey: SESSION_STORAGE_KEYS.COMPANY,
  });

  const { data: outletList, isFetching } = useGetOutletList({
    filters: activeFilters,
  });

  return (
    <ContentLayout routeTitle="Outlets">
      <div className="bg-card border rounded-md py-6">
        <OutletFilters
          filterForm={filterForm}
          onFilterChange={onFilterChange}
          onFilterRemove={onFilterRemove}
          isFilterActive={isFilterActive}
          onFilterReset={onFilterReset}
          onSearchSubmit={onSearchSubmit}
          onSearchClear={onSearchClear}
        />

        <OutletsTable
          isLoading={isFetching}
          data={outletList}
          pagination={pagination}
          onPaginationChange={onPaginationChange}
        />
      </div>
    </ContentLayout>
  );
}
