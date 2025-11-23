import { useCallback } from 'react';
import { type UseFormReturn } from 'react-hook-form';

import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { Button } from '@/components/ui/button';
import { CreatePositionForm } from '@/features/general-settings/positions/components/create-position/create-position-form';
import { SearchInput } from '@/shared/components/search-input';
import { usePermissionsData } from '@/store/permissions/permissions-store';
import type { GlobalFilters } from '@/types';

type PositionsFiltersProps = {
  filterForm: UseFormReturn<GlobalFilters>;
  onSearchClear: (name: keyof GlobalFilters) => void;
  onSearchSubmit: (name: keyof GlobalFilters) => void;
};

export function PositionsFilters({
  filterForm,
  onSearchClear,
  onSearchSubmit,
}: PositionsFiltersProps) {
  const { permissions } = usePermissionsData();

  const handleClearSearch = useCallback(() => {
    onSearchClear('name');
  }, [onSearchClear]);

  const handleSearchSubmit = useCallback(() => {
    onSearchSubmit('name');
  }, [onSearchSubmit]);

  const isSearchDirty = filterForm.getFieldState('name').isDirty;

  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 px-4 items-center mb-4">
      <SearchInput
        registration={filterForm.register('name')}
        handleClearSearch={handleClearSearch}
        onInputSubmit={handleSearchSubmit}
        isFieldDirty={isSearchDirty}
        className="h-auto py-[11px]"
        placeholder="Enter position name"
      />

      <WithContentPolicyGuard
        isPolicyValid={permissions?.admin?.position_management?.write}
      >
        <CreatePositionForm
          triggerButton={<Button className="mt-1">Add position</Button>}
        />
      </WithContentPolicyGuard>
    </div>
  );
}
