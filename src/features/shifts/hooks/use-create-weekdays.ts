import {
  eachDayOfInterval,
  endOfWeek,
  format,
  startOfWeek,
  type Day,
} from 'date-fns';
import { useMemo } from 'react';

import { DAY_WEEKDAY_MAP } from '@/utils/create-weekdays';

export function useCreateWeekdays({
  selectedDate,
  outletWeekStartDay,
}: {
  selectedDate: Date;
  outletWeekStartDay: string;
}) {
  const outlet_week_start = DAY_WEEKDAY_MAP[outletWeekStartDay] as Day;

  const start = startOfWeek(selectedDate, {
    weekStartsOn: outlet_week_start,
  });
  const end = endOfWeek(selectedDate, {
    weekStartsOn: outlet_week_start,
  });

  const weekDates = useMemo(() => {
    return eachDayOfInterval({ start, end }).map((date) => ({
      date,
      formatted: format(date, 'yyyy-MM-dd'),
      preview: format(date, 'EEE M/d'),
    }));
  }, [end, start]);

  return { weekDates };
}
