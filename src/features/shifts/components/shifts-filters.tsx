import { type Day } from 'date-fns';
import { useCallback, useMemo } from 'react';
import { type UseFormReturn } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import { WeekDatePicker } from '@/components/ui/date-picker/week-date-picker';
import { Select } from '@/components/ui/form/select';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetOutletPositions } from '@/features/company/api/queries/outlet/use-get-outlet-positions';
import { OUTLET_POSITIONS_INITIAL_FILTERS } from '@/features/company/config';
import { useGetShiftsStatuses } from '@/features/shifts/api/queries';
import {
  SHIFT_STATUS_ALLOWED_FOR_FILTER,
  type ShiftStateForFilters,
} from '@/features/shifts/config';
import { SearchInput } from '@/shared/components/search-input';
import { COMMON_BOOLEAN_OPTIONS } from '@/shared/config';
import type { GlobalFilters } from '@/types';
import {
  convertUppercaseToCapitalize,
  createSelectOption,
} from '@/utils/common';

type ShiftsFiltersProps = {
  isFilterActive: boolean;
  filterForm: UseFormReturn<GlobalFilters>;
  onFilterReset: VoidFunction;
  onFilterSubmit: (name: keyof GlobalFilters) => void;
  onFilterChange: (newValues: GlobalFilters) => void;
  onFilterRemove: (name: keyof GlobalFilters) => void;
  onSearchSubmit: (name: keyof GlobalFilters) => void;
  onSearchClear: (name: keyof GlobalFilters) => void;
  currentWeekDate: Date;
  outletWeekStart: Day;
  outletId: number;
  isLoadingShiftsList: boolean;
};

export function ShiftsFilters({
  filterForm,
  onFilterChange,
  onFilterRemove,
  isFilterActive,
  onFilterReset,
  onSearchSubmit,
  onSearchClear,
  outletWeekStart,
  currentWeekDate,
  outletId,
  isLoadingShiftsList,
}: ShiftsFiltersProps) {
  const { data: outletOptionsData, isLoading: isLoadingOutletPositions } =
    useGetOutletPositions({
      outletId: String(outletId),
      filters: OUTLET_POSITIONS_INITIAL_FILTERS,
    });

  const { data: shiftStatuses, isLoading: isLoadingShiftStatuses } =
    useGetShiftsStatuses();

  const positionsSelectOptions = useMemo(() => {
    return createSelectOption(
      outletOptionsData?.outlet_positions ?? [],
      (position) => ({
        label: convertUppercaseToCapitalize(position.position.name),
        value: String(position.position.id),
      }),
    );
  }, [outletOptionsData?.outlet_positions]);

  const shiftStatusesOptions = useMemo(() => {
    return createSelectOption(
      (shiftStatuses ?? []).filter((status) =>
        SHIFT_STATUS_ALLOWED_FOR_FILTER.includes(
          status.value as ShiftStateForFilters,
        ),
      ),
      (status) => ({
        label: convertUppercaseToCapitalize(status.name),
        value: String(status.value),
      }),
    );
  }, [shiftStatuses]);

  const handleClearMemberSearch = useCallback(() => {
    onSearchClear('member_name');
  }, [onSearchClear]);

  const handleMemberSearchSubmit = useCallback(() => {
    onSearchSubmit('member_name');
  }, [onSearchSubmit]);

  const handleWeekDateChange = useCallback(
    (dates: Date[]) => {
      onFilterChange({
        start_time: dates[0].toISOString(),
      });
    },
    [onFilterChange],
  );

  const handleClearWeekDate = useCallback(() => {
    onFilterRemove('start_time');
  }, [onFilterRemove]);

  const isMemberSearchDirty = filterForm.getFieldState('member_name').isDirty;

  return (
    <div className="px-6 mb-4">
      <div className="flex flex-col lg:flex-row gap-2 flex-wrap lg:items-center">
        <div className="flex-1 lg:max-w-[260px]">
          {isLoadingShiftsList ? (
            <Skeleton className="my-4 h-4 w-full min-w-[250px]" />
          ) : (
            <WeekDatePicker
              calendarStartDay={outletWeekStart}
              placeholder="Select week"
              initialDate={currentWeekDate}
              onSubmitDate={handleWeekDateChange}
              resetOnInitialDate
              className="py-[9px] h-auto w-full"
              onClearDate={handleClearWeekDate}
              showArrows
            />
          )}
        </div>

        <div className="min-w-[150px] w-full lg:w-auto lg:shrink-0">
          <SearchInput
            registration={filterForm.register('member_name')}
            handleClearSearch={handleClearMemberSearch}
            onInputSubmit={handleMemberSearchSubmit}
            isFieldDirty={isMemberSearchDirty}
            className="h-auto py-[11px]"
            placeholder="Member name"
          />
        </div>

        <div className="min-w-[160px] w-full lg:w-auto lg:shrink-0">
          <Select
            name="position_id"
            control={filterForm.control}
            isLoading={isLoadingOutletPositions}
            placeholder="Position"
            options={positionsSelectOptions}
            onChange={(value) => {
              onFilterChange({ position_id: value as string });
            }}
            onClear={() => onFilterRemove('position_id')}
            className="py-[10px]"
          />
        </div>

        <div className="min-w-[140px] w-full lg:w-auto lg:shrink-0">
          <Select
            name="shift_status"
            control={filterForm.control}
            placeholder="Shift Status"
            isLoading={isLoadingShiftStatuses}
            options={shiftStatusesOptions}
            onChange={(value) => {
              onFilterChange({ shift_status: value as string });
            }}
            onClear={() => onFilterRemove('shift_status')}
            className="py-[10px]"
          />
        </div>

        <div className="min-w-[150px] w-full lg:w-auto lg:shrink-0">
          <Select
            name="is_instant_payout"
            control={filterForm.control}
            placeholder="Instant Payout"
            options={COMMON_BOOLEAN_OPTIONS}
            onChange={(value) => {
              onFilterChange({ is_instant_payout: value as string });
            }}
            onClear={() => onFilterRemove('is_instant_payout')}
            className="py-[10px]"
          />
        </div>

        <div className="min-w-[150px] w-full lg:w-auto lg:shrink-0">
          <Select
            name="has_pending_requests"
            control={filterForm.control}
            placeholder="Pending Requests"
            options={COMMON_BOOLEAN_OPTIONS}
            onChange={(value) => {
              onFilterChange({ has_pending_requests: value as string });
            }}
            onClear={() => onFilterRemove('has_pending_requests')}
            className="py-[10px]"
          />
        </div>

        {isFilterActive && (
          <div className="shrink-0">
            <Button
              variant="link"
              size="sm"
              className="underline-offset-0 hover:no-underline h-10 px-2 mt-1 text-sm whitespace-nowrap"
              onClick={onFilterReset}
            >
              Clear all
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
