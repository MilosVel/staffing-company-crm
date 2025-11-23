import { useCallback } from 'react';
import { useParams } from 'react-router';

import { useGetOutletPositions } from '@/features/company/api/queries/outlet/use-get-outlet-positions';
import { AllOutletPositionsTable } from '@/features/company/components/outlet-details/positions/all-outlet-positions/all-outlet-positions-table';
import { OUTLET_POSITIONS_INITIAL_FILTERS } from '@/features/company/config';
import { useFilters } from '@/hooks';
import { useGetGeneralPositionList } from '@/shared/api/queries';
import { SearchInput } from '@/shared/components/search-input';
import { GENERAL_POSITIONS_INITIAL_FILTERS } from '@/shared/config';

export function AllPositionsRoute() {
  const { outletId } = useParams();

  const {
    activeFilters,
    onSearchClear,
    filterForm,
    pagination,
    onPaginationChange,
    onSearchSubmit,
  } = useFilters({
    initialFilters: GENERAL_POSITIONS_INITIAL_FILTERS,
  });

  const { isLoading: isLoadingOutletPositions, positionIds } =
    useGetOutletPositions({
      outletId: outletId ?? '',
      filters: OUTLET_POSITIONS_INITIAL_FILTERS,
    });

  const { isFetching: isLoadingPositions, data: allPositionsData } =
    useGetGeneralPositionList({ filters: activeFilters });

  const handleClearSearch = useCallback(() => {
    onSearchClear('name');
  }, [onSearchClear]);

  const handleSearchSubmit = useCallback(() => {
    onSearchSubmit('name');
  }, [onSearchSubmit]);

  const isLoading = isLoadingPositions || isLoadingOutletPositions;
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

      <AllOutletPositionsTable
        isLoading={isLoading}
        data={allPositionsData}
        customPositionsIds={positionIds}
        pagination={pagination}
        onPaginationChange={onPaginationChange}
      />
    </>
  );
}
