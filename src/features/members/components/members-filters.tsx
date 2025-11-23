import { useCallback } from 'react';
import { type UseFormReturn } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/form/select';
import { MEMBERS_SORTING_OPTIONS } from '@/features/members/config';
import {
  useGeneralPositionsSelectOptions,
  useGetMemberStatusSelectOptions,
} from '@/features/members/hooks';
import { SearchInput } from '@/shared/components/search-input';
import type { GlobalFilters } from '@/types';
import { cn } from '@/utils/theme';

type MembersFiltersProps = {
  isFilterActive: boolean;
  filterForm: UseFormReturn<GlobalFilters>;
  onFilterReset: VoidFunction;
  onFilterSubmit: (name: keyof GlobalFilters) => void;
  onFilterChange: (newValues: GlobalFilters) => void;
  onFilterRemove: (name: keyof GlobalFilters) => void;
  onSearchSubmit: (name: keyof GlobalFilters) => void;
  onSearchClear: (name: keyof GlobalFilters) => void;
};

export function MembersFilters({
  filterForm,
  onFilterChange,
  onFilterRemove,
  isFilterActive,
  onFilterReset,
  onSearchSubmit,
  onSearchClear,
}: MembersFiltersProps) {
  const { statuses: member_statuses = [], isLoadingMemberStatuses } =
    useGetMemberStatusSelectOptions();
  const { positions } = useGeneralPositionsSelectOptions();

  const handleClearSearch = useCallback(
    (name: keyof GlobalFilters) => {
      onSearchClear(name);
    },
    [onSearchClear],
  );

  const handleSearchSubmit = useCallback(
    (name: keyof GlobalFilters) => {
      onSearchSubmit(name);
    },
    [onSearchSubmit],
  );

  const isNameSearchDirty = filterForm.getFieldState('name').isDirty;
  const isZipSearchDirty = filterForm.getFieldState('zip').isDirty;

  return (
    <div
      className={cn(
        'flex flex-col lg:flex-row lg:items-center md:gap-x-5 px-4 justify-start mb-4',
      )}
    >
      <SearchInput
        registration={filterForm.register('name')}
        handleClearSearch={() => handleClearSearch('name')}
        onInputSubmit={() => handleSearchSubmit('name')}
        isFieldDirty={isNameSearchDirty}
        className="h-auto py-[11px]"
        placeholder="Enter member name"
      />
      <SearchInput
        registration={filterForm.register('zip')}
        handleClearSearch={() => handleClearSearch('zip')}
        onInputSubmit={() => handleSearchSubmit('zip')}
        isFieldDirty={isZipSearchDirty}
        className="h-auto py-[11px]"
        placeholder="Enter zip code"
      />

      <Select
        name="position_id"
        control={filterForm.control}
        placeholder="Position"
        options={positions}
        onChange={(value) => {
          onFilterChange({ position_id: value as string });
        }}
        onClear={() => onFilterRemove('position_id')}
        className="py-[10px]"
      />

      <Select
        name="status"
        control={filterForm.control}
        placeholder="Status"
        options={member_statuses}
        onChange={(value) => {
          onFilterChange({ status: value as string });
        }}
        isClearable={false}
        className="py-[10px]"
        isLoading={isLoadingMemberStatuses}
      />

      <div className="flex items-center gap-x-1">
        <p className="mt-1">Sort:</p>
        <Select
          name="sort"
          control={filterForm.control}
          placeholder="Sort"
          options={MEMBERS_SORTING_OPTIONS}
          onChange={(value) => {
            onFilterChange({ sort: value as string });
          }}
          onClear={() => onFilterRemove('sort')}
          isClearable={false}
          className="py-[10px]"
        />
      </div>

      {isFilterActive && (
        <Button
          variant="link"
          className="underline-offset-0 hover:no-underline w-fit p-0 pt-1"
          onClick={onFilterReset}
        >
          Clear filters
        </Button>
      )}
    </div>
  );
}
