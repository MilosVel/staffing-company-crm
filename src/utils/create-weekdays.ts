import { type Day } from 'date-fns';

import { createSelectOption } from '@/utils/common';

export const WEEKDAY_MAP: Record<number, string> = {
  0: 'Monday',
  1: 'Tuesday',
  2: 'Wednesday',
  3: 'Thursday',
  4: 'Friday',
  5: 'Saturday',
  6: 'Sunday',
};

export function createWeekdayOptions({
  weeknameAsValue,
}: {
  weeknameAsValue?: boolean;
}) {
  return createSelectOption(Object.entries(WEEKDAY_MAP), ([value, label]) => ({
    value: weeknameAsValue ? label : value,
    label,
  }));
}

function createWeekdayMap(useServerValues = false) {
  const days = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
  ];

  return days.reduce(
    (map, day, index) => {
      map[day] = useServerValues ? index : (index + 1) % 7;
      return map;
    },
    {} as Record<string, number>,
  );
}

export const DAY_WEEKDAY_MAP = createWeekdayMap();

export function getWeekdayName(startDay: string) {
  return DAY_WEEKDAY_MAP[startDay] as Day;
}
