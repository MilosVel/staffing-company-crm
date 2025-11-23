import { useCallback } from 'react';
import { type UseFormReturn } from 'react-hook-form';

import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/form/select';
import { CreateAgentForm } from '@/features/general-settings/roles-and-permissions/components/create-agent/create-agent-form';
import { useAgentSelectOptions } from '@/features/general-settings/roles-and-permissions/hooks/use-agent-select-options';
import { SearchInput } from '@/shared/components/search-input';
import { usePermissionsData } from '@/store/permissions/permissions-store';
import type { GlobalFilters } from '@/types';
import { cn } from '@/utils/theme';

type AgentsTableFiltersProps = {
  isFilterActive: boolean;
  filterForm: UseFormReturn<GlobalFilters>;
  onFilterSubmit: (name: keyof GlobalFilters) => void;
  onFilterChange: (newValues: GlobalFilters) => void;
  onFilterRemove: (name: keyof GlobalFilters) => void;
  onSearchSubmit: (name: keyof GlobalFilters) => void;
  onSearchClear: (name: keyof GlobalFilters) => void;
  onFilterReset: VoidFunction;
};

export function AgentsTableFilters({
  filterForm,
  onFilterChange,
  onFilterRemove,
  isFilterActive,
  onFilterReset,
  onSearchSubmit,
  onSearchClear,
}: AgentsTableFiltersProps) {
  const { permissions } = usePermissionsData();

  const { profileStatusOptions, roleOptions } = useAgentSelectOptions();

  const handleClearSearch = useCallback(() => {
    onSearchClear('full_name');
  }, [onSearchClear]);

  const handleSearchSubmit = useCallback(() => {
    onSearchSubmit('full_name');
  }, [onSearchSubmit]);

  const isSearchDirty = filterForm.getFieldState('full_name').isDirty;

  return (
    <div
      className={cn(
        'flex flex-col lg:flex-row md:gap-x-5 px-4 justify-between mb-4 lg:mb-0',
        {
          'md:flex-row': !isFilterActive,
        },
      )}
    >
      <div className="flex md:items-center md:gap-x-4 mb-4 flex-col md:flex-row">
        <SearchInput
          registration={filterForm.register('full_name')}
          handleClearSearch={handleClearSearch}
          onInputSubmit={handleSearchSubmit}
          isFieldDirty={isSearchDirty}
          className="h-auto py-[11px]"
          placeholder="Enter agent name"
        />

        <Select
          name="status"
          control={filterForm.control}
          placeholder="Status"
          options={profileStatusOptions}
          onChange={(value) => {
            onFilterChange({ status: value as string });
          }}
          onClear={() => onFilterRemove('status')}
          className="py-[10px]"
        />

        <Select
          name="role_id"
          control={filterForm.control}
          placeholder="Role"
          options={roleOptions}
          onChange={(value) => {
            onFilterChange({ role_id: value as string });
          }}
          onClear={() => onFilterRemove('role_id')}
          className="py-[10px]"
        />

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

      <WithContentPolicyGuard isPolicyValid={permissions?.admin?.agent?.write}>
        <CreateAgentForm
          triggerButton={
            <Button className="md:mt-1 md:w-fit" variant="default">
              Create agent
            </Button>
          }
        />
      </WithContentPolicyGuard>
    </div>
  );
}
