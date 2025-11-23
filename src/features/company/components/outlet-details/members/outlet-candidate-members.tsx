import { useCallback, useMemo } from 'react';
import { useParams } from 'react-router';

import { Select } from '@/components/ui/form/select';
import { useGetOutletCandidateMembers } from '@/features/company/api/queries/outlet/use-get-outlet-candidate-members';
import { EmptyMembersList } from '@/features/company/components/outlet-details/members/outlet-candidate-members-empty';
import { MembersList } from '@/features/company/components/outlet-details/members/outlet-candidate-members-list';
import { CandidateMembersLoader } from '@/features/company/components/outlet-details/members/outlet-candidate-members-loader';
import { type CandidateMembers } from '@/features/company/components/outlet-details/members/outlet-members-config';
import { useFilters } from '@/hooks';
import { SearchInput } from '@/shared/components/search-input';
import type { SelectOption } from '@/types';

type OutletCandidateMembersProps = {
  selectedCandidateMembers: CandidateMembers[];
  onPositionClick: (memberId: number, positionId: number) => void;
  outletPositions: SelectOption[];
};

export function OutletCandidateMembers({
  selectedCandidateMembers,
  onPositionClick,
  outletPositions,
}: OutletCandidateMembersProps) {
  const { outletId } = useParams();

  const {
    activeFilters,
    onFilterChange,
    onFilterRemove,
    filterForm,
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
    data: candidateMembersResponse,
    isLoading: isLoadingCandidateMembers,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useGetOutletCandidateMembers({
    outletId: outletId as string,
    filters: activeFilters,
  });

  const handleClearSearch = useCallback(() => {
    onSearchClear('full_name');
  }, [onSearchClear]);

  const handleSearchSubmit = useCallback(() => {
    onSearchSubmit('full_name');
  }, [onSearchSubmit]);

  const handleLoadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const isSearchDirty = filterForm.getFieldState('full_name').isDirty;

  const allMembers = useMemo(
    () =>
      candidateMembersResponse?.pages.flatMap(
        (page) => page.member_outlet_positions,
      ) ?? [],
    [candidateMembersResponse],
  );

  const handlePositionClick = useCallback(
    (memberId: number, positionId: number) => {
      onPositionClick(memberId, positionId);
    },
    [onPositionClick],
  );

  let content: React.JSX.Element;

  if (isLoadingCandidateMembers) {
    content = <CandidateMembersLoader />;
  } else if (!allMembers?.length) {
    content = <EmptyMembersList isSearchDirty={isSearchDirty} />;
  } else {
    content = (
      <MembersList
        members={allMembers}
        selectedCandidateMembers={selectedCandidateMembers}
        onPositionClick={handlePositionClick}
        onBottomReached={handleLoadMore}
        isFetchingNextPage={isFetchingNextPage}
      />
    );
  }

  return (
    <div className="flex flex-col h-[50vh]">
      <div className="bg-card rounded-lg p-4 shadow-sm">
        <div className="flex flex-col space-y-3 md:flex-row md:space-y-0 md:space-x-3">
          <div className="flex-1">
            <SearchInput
              registration={filterForm.register('full_name')}
              handleClearSearch={handleClearSearch}
              onInputSubmit={handleSearchSubmit}
              isFieldDirty={isSearchDirty}
              className="h-auto py-[10px]"
              placeholder="Enter member name"
            />
          </div>
          <div className="w-full md:w-1/3">
            <Select
              name="position_id"
              control={filterForm.control}
              placeholder="Select position"
              options={outletPositions}
              onChange={(value) => {
                onFilterChange({ position_id: value as string });
              }}
              onClear={() => onFilterRemove('position_id')}
              className="h-auto py-[9px]"
            />
          </div>
        </div>
      </div>

      {content}
    </div>
  );
}
