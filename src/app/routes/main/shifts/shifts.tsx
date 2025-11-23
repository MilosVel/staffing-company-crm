import { useCallback, useMemo } from 'react';

import type { IAgentOutletAccount } from '@/api/agent/dto/agent-dto';
import { ContentLayout } from '@/components/layouts/content-layout';
import { useGetShiftsList } from '@/features/shifts/api/queries';
import { OutletSelector } from '@/features/shifts/components/outlet-selector';
import { ShiftsFilters } from '@/features/shifts/components/shifts-filters';
import { ShiftsTable } from '@/features/shifts/components/shifts-table';
import { createShiftsInitialFilters } from '@/features/shifts/config';
import { useFilters, useSessionStorage } from '@/hooks';
import { SESSION_STORAGE_KEYS } from '@/shared/constants';
import { createOutletStartDate } from '@/shared/utils';
import { getWeekdayName } from '@/utils/create-weekdays';
import { sessionStorageUtils } from '@/utils/session-storage';

export function ShiftsRoute() {
  const [selectedOutlet, setSelectedOutlet] = useSessionStorage<
    Partial<IAgentOutletAccount | null>
  >(SESSION_STORAGE_KEYS.SHIFTS_SELECTED_OUTLET, null);

  const outletWeekStart = useMemo(
    () => getWeekdayName(selectedOutlet?.week_start_day || ''),
    [selectedOutlet?.week_start_day],
  );

  const initialFilters = useMemo(
    () =>
      createShiftsInitialFilters(
        selectedOutlet?.timezone
          ? createOutletStartDate(outletWeekStart, selectedOutlet.timezone)
          : '',
      ),
    [selectedOutlet?.timezone, outletWeekStart],
  );

  const storageKey = useMemo(
    () =>
      selectedOutlet
        ? `${SESSION_STORAGE_KEYS.SHIFTS}-${selectedOutlet.id}`
        : '',
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selectedOutlet?.id],
  );

  const {
    isFilterActive,
    activeFilters,
    onFilterChange,
    onFilterSubmit,
    onFilterRemove,
    onFilterReset,
    filterForm,
    pagination,
    onPaginationChange,
    onSearchSubmit,
    onSearchClear,
  } = useFilters({
    initialFilters,
    blacklistFilters: ['start_time'],
    enabled: !!selectedOutlet?.timezone,
    storageKey,
  });

  const {
    data: shiftsList,
    isFetching,
    isLoading: isLoadingShiftsList,
  } = useGetShiftsList({
    filters: activeFilters,
    outletId: selectedOutlet?.id as number,
  });

  const handleOutletSelect = useCallback(
    (outlet: IAgentOutletAccount | null) => {
      setSelectedOutlet(outlet);
    },
    [setSelectedOutlet],
  );

  const handleOutletClear = useCallback(() => {
    setSelectedOutlet(null);
    onFilterReset();
    sessionStorageUtils.clearByKeys(SESSION_STORAGE_KEYS.SHIFTS);
  }, [setSelectedOutlet, onFilterReset]);

  const currentWeekDate = filterForm.watch('start_time')
    ? new Date(filterForm.watch('start_time')!)
    : new Date();

  return (
    <ContentLayout routeTitle="Shifts">
      <div className="space-y-6">
        <div className="bg-card border rounded-md p-6 max-w-md">
          <OutletSelector
            onOutletSelect={handleOutletSelect}
            onOutletClear={handleOutletClear}
            selectedOutletId={String(selectedOutlet?.id)}
          />
        </div>

        {selectedOutlet && (
          <div className="bg-card border rounded-md py-6">
            <ShiftsFilters
              outletId={selectedOutlet?.id as number}
              outletWeekStart={outletWeekStart}
              currentWeekDate={currentWeekDate}
              filterForm={filterForm}
              onFilterSubmit={onFilterSubmit}
              onFilterChange={onFilterChange}
              onFilterRemove={onFilterRemove}
              isFilterActive={isFilterActive}
              onFilterReset={onFilterReset}
              onSearchSubmit={onSearchSubmit}
              onSearchClear={onSearchClear}
              isLoadingShiftsList={isLoadingShiftsList}
            />

            <ShiftsTable
              isLoading={isFetching}
              data={shiftsList}
              pagination={pagination}
              onPaginationChange={onPaginationChange}
              currentWeekDate={currentWeekDate}
              outletWeekStartDay={selectedOutlet?.week_start_day || ''}
              outletTimezone={selectedOutlet?.timezone}
            />
          </div>
        )}
      </div>
    </ContentLayout>
  );
}
