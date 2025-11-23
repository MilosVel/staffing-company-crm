import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  type PaginationState,
  useReactTable,
} from '@tanstack/react-table';
import { isSameDay } from 'date-fns';
import { CalendarCheck2 } from 'lucide-react';
import { memo, useMemo } from 'react';
import { useNavigate } from 'react-router';

import type { IShift, IShiftsListResponse } from '@/api/crm/dto/shifts-dto';
import { appRoutes } from '@/app/config/app-routes';
import { Pagination } from '@/components/ui/table/pagination';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table/table';
import { shiftsTableColumns } from '@/features/shifts/components/shifts-table-columns';
import { ShiftsTableLoader } from '@/features/shifts/components/shifts-table-loader';
import { SHIFT_STATE } from '@/features/shifts/config';
import { useCreateWeekdays } from '@/features/shifts/hooks/';
import { createWeekStructure } from '@/features/shifts/utils/create-shift-weekdays';
import { formatISOString } from '@/utils/format-date';
import { calculateHoursDifference } from '@/utils/format-time';
import { cn } from '@/utils/theme';

type ShiftsTableProps = {
  data: IShiftsListResponse | undefined;
  pagination: PaginationState;
  onPaginationChange: (pagination: PaginationState) => void;
  isLoading: boolean;
  currentWeekDate: Date;
  outletWeekStartDay: string;
  outletTimezone?: string;
};

function ShiftsTableComponent({
  isLoading,
  data,
  pagination,
  onPaginationChange,
  currentWeekDate,
  outletWeekStartDay,
  outletTimezone,
}: ShiftsTableProps) {
  const navigate = useNavigate();

  const { weekDates } = useCreateWeekdays({
    selectedDate: currentWeekDate,
    outletWeekStartDay,
  });

  const tableData = useMemo(
    () => data?.shift_list ?? [],
    [data?.shift_list],
  ) as IShift[];

  const weekStructure = useMemo(() => {
    return createWeekStructure(tableData, weekDates, isLoading, outletTimezone);
  }, [tableData, isLoading, weekDates, outletTimezone]);

  const table = useReactTable<IShift>({
    data: tableData,
    columns: shiftsTableColumns,
    pageCount: data?.total_pages,
    onPaginationChange: (updater) => {
      if (typeof updater !== 'function') return;
      const newPageInfo = updater(pagination);
      onPaginationChange(newPageInfo);
    },
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    manualPagination: true,
    manualFiltering: true,
    manualSorting: true,
    state: {
      pagination,
    },
  });

  if (isLoading) {
    return <ShiftsTableLoader />;
  }

  return (
    <>
      <div className="border-t border-b rounded-none relative overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="sticky-left-column bg-card w-40 min-w-40 text-[12px] z-20">
                Date & Statistics
              </TableHead>

              {table.getHeaderGroups().map((headerGroup) =>
                headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className="text-[12px] bg-card z-30"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                )),
              )}
            </TableRow>
          </TableHeader>

          <TableBody>
            {weekStructure.flatMap((weekDay) => {
              const isToday = isSameDay(weekDay.date, new Date());

              if (weekDay.shifts.length === 0) {
                return (
                  <TableRow key={weekDay.date.toISOString()}>
                    <TableCell
                      className={cn(
                        'sticky-left-column p-0 z-20 w-40 min-w-40 bg-card',
                      )}
                    >
                      <div className="p-4 rounded-none">
                        {isToday && (
                          <div className="flex items-center gap-x-1 mb-2">
                            <CalendarCheck2 className="text-primary size-4" />
                            <p className="text-primary font-lexend">Today</p>
                          </div>
                        )}
                        <h3 className="text-md font-lexend mb-2">
                          {formatISOString({
                            date: weekDay.date.toISOString(),
                            formatOption: 'EEE M/d',
                          })}
                        </h3>
                        <div className="text-sm">
                          <div className="text-muted-foreground">
                            No shifts for this weekday
                          </div>
                        </div>
                      </div>
                    </TableCell>

                    {shiftsTableColumns.map((column, index) => (
                      <TableCell
                        key={`${weekDay.date.toISOString()}-${index}`}
                        className={cn(
                          column.meta?.headerClassName,
                          'bg-card text-muted-foreground',
                        )}
                      >
                        /
                      </TableCell>
                    ))}
                  </TableRow>
                );
              }

              return weekDay.shifts.map((shift, shiftIndex) => {
                const tableRow = table
                  .getRowModel()
                  .rows.find((row) => row.original.id === shift.id);

                const isShiftCompleted = shift.status === SHIFT_STATE.COMPLETED;
                const hasClockTimes =
                  !!shift.clock_in_time && !!shift.clock_out_time;

                const hasCompletedShiftAndClockTimes =
                  isShiftCompleted && hasClockTimes;

                let isOverworked = false;
                let isUnderworked = false;
                let workTimeDifference = 0;

                if (hasCompletedShiftAndClockTimes) {
                  const scheduledHours = calculateHoursDifference(
                    shift.shift_hours.start_time,
                    shift.shift_hours.end_time,
                  );

                  const workedHours = calculateHoursDifference(
                    shift.clock_in_time || '',
                    shift.clock_out_time || '',
                  );

                  workTimeDifference = workedHours - scheduledHours;
                  isOverworked = workTimeDifference > 0;
                  isUnderworked = workTimeDifference < 0;
                }

                return (
                  <TableRow key={shift.id} className="cursor-initial">
                    {shiftIndex === 0 && (
                      <TableCell
                        className={cn(
                          'sticky-left-column p-0 z-20 w-40 min-w-40 bg-card align-top',
                        )}
                        rowSpan={weekDay.shifts.length}
                      >
                        <div className="h-full rounded-none flex flex-col justify-center p-4">
                          {isToday && (
                            <div className="flex items-center gap-x-1 mb-2">
                              <CalendarCheck2 className="text-primary size-4" />
                              <p className="text-primary font-lexend">Today</p>
                            </div>
                          )}
                          <h3 className="text-md font-lexend mb-2">
                            {formatISOString({
                              date: weekDay.date.toISOString(),
                              formatOption: 'EEE M/d',
                            })}
                          </h3>
                          <div className="text-sm">
                            <div className="text-muted-foreground space-y-1">
                              <div>Total: {weekDay.shifts.length}</div>
                            </div>
                          </div>
                        </div>
                      </TableCell>
                    )}

                    {tableRow?.getVisibleCells().map((cell) => (
                      <TableCell
                        key={cell.id}
                        className={cn(
                          'cursor-pointer',
                          cell?.column?.columnDef?.meta?.headerClassName,
                          {
                            'bg-destructive/5':
                              hasCompletedShiftAndClockTimes && isUnderworked,
                          },
                          {
                            'bg-success/5':
                              hasCompletedShiftAndClockTimes && isOverworked,
                          },
                        )}
                        onClick={() => {
                          navigate(appRoutes.main.shifts.details(shift.id));
                        }}
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                );
              });
            })}
          </TableBody>
        </Table>
      </div>

      {!!data?.total_pages && <Pagination table={table} />}
    </>
  );
}

export const ShiftsTable = memo(ShiftsTableComponent);
