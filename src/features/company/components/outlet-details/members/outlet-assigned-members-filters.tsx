import { useCallback } from 'react';
import { type UseFormReturn } from 'react-hook-form';

import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/form/select';
import { SearchInput } from '@/shared/components/search-input';
import { usePermissionsData } from '@/store';
import type { GlobalFilters, SelectOption } from '@/types';

type OutletAssignedMembersFiltersProps = {
  positionOptions: SelectOption[];
  filterForm: UseFormReturn<GlobalFilters>;
  onFilterChange: (newValues: GlobalFilters) => void;
  onFilterRemove: (name: keyof GlobalFilters) => void;
  onSearchClear: (name: keyof GlobalFilters) => void;
  onAddMemberClick: VoidFunction;
  onSearchSubmit: (name: keyof GlobalFilters) => void;
  isSearchDirty: boolean;
};

export function OutletAssignedMembersFilters({
  filterForm,
  onFilterChange,
  onFilterRemove,
  onAddMemberClick,
  positionOptions,
  onSearchSubmit,
  onSearchClear,
  isSearchDirty,
}: OutletAssignedMembersFiltersProps) {
  const { permissions } = usePermissionsData();

  const handleClearSearch = useCallback(() => {
    onSearchClear('full_name');
  }, [onSearchClear]);

  const handleSearchSubmit = useCallback(() => {
    onSearchSubmit('full_name');
  }, [onSearchSubmit]);

  return (
    <div className="grid md:grid-cols-4 gap-4 items-center my-4">
      <div className="md:col-span-2">
        <SearchInput
          registration={filterForm.register('full_name')}
          handleClearSearch={handleClearSearch}
          onInputSubmit={handleSearchSubmit}
          isFieldDirty={isSearchDirty}
          className="h-auto py-[10px]"
          placeholder="Enter member name"
        />
      </div>
      <div className="md:col-span-1">
        <Select
          name="position_id"
          control={filterForm.control}
          placeholder="Select position"
          options={positionOptions}
          onChange={(value) => {
            onFilterChange({ position_id: value as string });
          }}
          onClear={() => onFilterRemove('position_id')}
          className="h-auto py-[9px]"
        />
      </div>
      <div className="md:col-span-1">
        <WithContentPolicyGuard
          isPolicyValid={
            permissions?.client_member?.outlet_position_assignment?.write
          }
        >
          <Button
            variant="outline"
            onClick={onAddMemberClick}
            className="w-full md:w-fit mt-1 md:block md:ml-auto"
          >
            Add New Member
          </Button>
        </WithContentPolicyGuard>
      </div>
    </div>
  );
}
