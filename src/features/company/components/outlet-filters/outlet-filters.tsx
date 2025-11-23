import { useCallback } from 'react';
import { type UseFormReturn } from 'react-hook-form';

import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/form/select';
import { CreateOutletForm } from '@/features/company/components/create-outlet/create-outlet-form';
import { useOutletSelectOptions } from '@/features/company/hooks';
import { SearchInput } from '@/shared/components/search-input';
import { usePermissionsData } from '@/store/permissions/permissions-store';
import type { GlobalFilters } from '@/types';
import { cn } from '@/utils/theme';

type OutletFiltersProps = {
  isFilterActive: boolean;
  filterForm: UseFormReturn<GlobalFilters>;
  onFilterChange: (newValues: GlobalFilters) => void;
  onFilterRemove: (name: keyof GlobalFilters) => void;
  onSearchSubmit: (name: keyof GlobalFilters) => void;
  onSearchClear: (name: keyof GlobalFilters) => void;
  onFilterReset: VoidFunction;
};

export function OutletFilters({
  filterForm,
  onFilterChange,
  onFilterRemove,
  isFilterActive,
  onFilterReset,
  onSearchSubmit,
  onSearchClear,
}: OutletFiltersProps) {
  const { permissions } = usePermissionsData();
  const { outletStatus, businessType } = useOutletSelectOptions();

  const handleClearSearch = useCallback(() => {
    onSearchClear('name');
  }, [onSearchClear]);

  const handleSearchSubmit = useCallback(() => {
    onSearchSubmit('name');
  }, [onSearchSubmit]);

  const isSearchDirty = filterForm.getFieldState('name').isDirty;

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
          registration={filterForm.register('name')}
          handleClearSearch={handleClearSearch}
          onInputSubmit={handleSearchSubmit}
          isFieldDirty={isSearchDirty}
          className="h-auto py-[11px]"
          placeholder="Enter outlet name"
        />

        <Select
          name="business_type"
          control={filterForm.control}
          placeholder="Business type"
          options={businessType}
          onChange={(value) => {
            onFilterChange({ business_type: value as string });
          }}
          onClear={() => onFilterRemove('business_type')}
          className="py-[10px]"
        />

        <Select
          name="outlet_status"
          control={filterForm.control}
          placeholder="Outlet status"
          options={outletStatus}
          onChange={(value) => {
            onFilterChange({ outlet_status: value as string });
          }}
          onClear={() => onFilterRemove('outlet_status')}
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
      <WithContentPolicyGuard
        isPolicyValid={permissions?.client?.outlet?.write}
      >
        <CreateOutletForm
          triggerButton={
            <Button className="md:mt-1 md:w-fit" variant="default">
              Add outlet
            </Button>
          }
        />
      </WithContentPolicyGuard>
    </div>
  );
}
