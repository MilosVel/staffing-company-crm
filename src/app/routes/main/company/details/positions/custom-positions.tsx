import { useCallback } from 'react';
import { useParams } from 'react-router';

import { useGetOutletDetails } from '@/features/company/api/queries/outlet/use-get-outlet-details';
import { useGetOutletPositions } from '@/features/company/api/queries/outlet/use-get-outlet-positions';
import { CustomPositionsTable } from '@/features/company/components/outlet-details/positions/custom-positions/custom-positions-table';
import { OUTLET_POSITIONS_INITIAL_FILTERS } from '@/features/company/config';
import { useFilters } from '@/hooks';
import { SearchInput } from '@/shared/components/search-input';

export function CustomPositionsRoute() {
  const { outletId } = useParams();

  const {
    activeFilters,
    filterForm,
    pagination,
    onPaginationChange,
    onSearchSubmit,
    onSearchClear,
  } = useFilters({
    initialFilters: OUTLET_POSITIONS_INITIAL_FILTERS,
  });

  const { data: outletDetails } = useGetOutletDetails({
    outletId: outletId as string,
  });

  const { isFetching: isLoadingOutletPositions, data: customPositionData } =
    useGetOutletPositions({
      outletId: outletId ?? '',
      filters: activeFilters,
    });

  const handleClearSearch = useCallback(() => {
    onSearchClear('name');
  }, [onSearchClear]);

  const handleSearchSubmit = useCallback(() => {
    onSearchSubmit('name');
  }, [onSearchSubmit]);

  const isSearchDirty = filterForm.getFieldState('name').isDirty;

  return (
    <>
      <div className="md:w-1/3">
        <SearchInput
          registration={filterForm.register('name')}
          handleClearSearch={handleClearSearch}
          onInputSubmit={handleSearchSubmit}
          isFieldDirty={isSearchDirty}
          className="h-auto py-[10px]"
          placeholder="Enter position name"
        />
      </div>

      <CustomPositionsTable
        isLoading={isLoadingOutletPositions}
        data={customPositionData}
        outletTimezone={outletDetails?.timezone as string}
        pagination={pagination}
        onPaginationChange={onPaginationChange}
      />
    </>
  );
}
