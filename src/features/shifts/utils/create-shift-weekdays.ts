import { formatInTimeZone } from 'date-fns-tz';

import type { IShift } from '@/api/crm/dto/shifts-dto';

type WeekDay = {
  date: Date;
  dayName: string;
  shifts: IShift[];
};

export function createWeekStructure(
  tableData: IShift[],
  weekDates: { date: Date; formatted: string }[],
  isLoading: boolean,
  outletTimezone?: string,
): WeekDay[] {
  if (isLoading) return [];

  const shiftsByDate = tableData.reduce(
    (acc, shift) => {
      if (!shift.shift_hours.start_time) return acc;

      const timezoneToUse = outletTimezone || shift.shift_hours.timezone;

      const shiftDateKey = formatInTimeZone(
        shift.shift_hours.start_time,
        timezoneToUse,
        'yyyy-MM-dd',
      );

      if (!acc[shiftDateKey]) {
        acc[shiftDateKey] = [];
      }
      acc[shiftDateKey].push(shift);

      return acc;
    },
    {} as Record<string, IShift[]>,
  );

  const weekDays: WeekDay[] = weekDates.reduce((acc, weekDate) => {
    const weekDateKey = weekDate.formatted;
    const dayShifts = shiftsByDate[weekDateKey] || [];

    acc.push({
      date: weekDate.date,
      dayName: weekDate.formatted,
      shifts: dayShifts,
    });

    return acc;
  }, [] as WeekDay[]);

  return weekDays;
}
