import { useMemo } from 'react';

import { useGetOutletAssignedMembers } from '@/features/company/api/queries/outlet/use-get-outlet-assigned-members';
import { useGetOutletPositions } from '@/features/company/api/queries/outlet/use-get-outlet-positions';
import { OUTLET_POSITIONS_INITIAL_FILTERS } from '@/features/company/config';
import { useFilters } from '@/hooks';
import { createSelectOption } from '@/utils/common';

export function useOutletAssignedMembersData({
  outletId,
}: {
  outletId: string;
}) {
  const {
    activeFilters,
    onFilterChange,
    onFilterRemove,
    filterForm,
    pagination,
    onPaginationChange,
    onSearchSubmit,
    onSearchClear,
  } = useFilters({
    initialFilters: {
      full_name: '',
      position_id: '',
      page: 1,
      page_size: 20,
    },
  });

  const {
    data: outletAssignedMembersData,
    isLoading: isLoadingAssignedMembers,
  } = useGetOutletAssignedMembers({
    outletId: outletId ?? '',
    filters: activeFilters,
  });

  const { isLoading: isLoadingPositions, data: outletPositionsData } =
    useGetOutletPositions({
      outletId: outletId ?? '',
      filters: OUTLET_POSITIONS_INITIAL_FILTERS,
    });

  const outletPositions = useMemo(() => {
    return createSelectOption(
      outletPositionsData?.outlet_positions ?? [],
      (position) => ({
        label: position.position.name,
        value: position.position_id.toString(),
      }),
    );
  }, [outletPositionsData?.outlet_positions]);

  const isLoading = isLoadingAssignedMembers || isLoadingPositions;
  const isSearchDirty = filterForm.getFieldState('full_name').isDirty;

  return {
    onFilterChange,
    onFilterRemove,
    filterForm,
    pagination,
    onPaginationChange,
    onSearchSubmit,
    onSearchClear,
    outletAssignedMembersData,
    outletPositions,
    isLoading,
    isSearchDirty,
  };
}
