import { useMemo, useState } from 'react';

import { WeekDatePicker } from '@/components/ui/date-picker/week-date-picker';
import { useGetShiftFulfilmentStatistics } from '@/features/statistics/api/shift-fullfilment/queries';
import { ShiftStatsCard } from '@/features/statistics/components/shift-fullfilment/shifts-stats-card';
import { createShiftStatsChart } from '@/features/statistics/utils/create-shift-stats-chart';
import { MONDAY_WEEK_NUMBER } from '@/shared/constants';
import {
  convertDateToOutletMidnight,
  formatDateToString,
  getCurrentWeekDates,
} from '@/utils/format-date';

const { startOfWeek, endOfWeek } = getCurrentWeekDates(MONDAY_WEEK_NUMBER);

export function WeeklyStatisticsRoute() {
  const [selectedDate, setSelectedDate] = useState({
    startDate: startOfWeek,
    endDate: endOfWeek,
  });

  const {
    data: shiftFullfilmentStatisticsData,
    isLoading: isLoadingShiftFulfilmentStatistics,
  } = useGetShiftFulfilmentStatistics({
    start_time: convertDateToOutletMidnight(selectedDate.startDate),
    number_of_days: 7,
  });

  const chartData = useMemo(() => {
    if (!shiftFullfilmentStatisticsData?.shifts_in_status_count) return [];

    return createShiftStatsChart(
      shiftFullfilmentStatisticsData.shifts_in_status_count,
      shiftFullfilmentStatisticsData.total_shifts,
    );
  }, [shiftFullfilmentStatisticsData]);

  const handleClearDate = () => {
    setSelectedDate({
      startDate: startOfWeek,
      endDate: endOfWeek,
    });
  };

  const handleSubmitDate = (date: Date[]) => {
    setSelectedDate({
      startDate: date[0],
      endDate: date[1],
    });
  };

  const selectedStartDate = formatDateToString({
    date: selectedDate.startDate,
    formatOption: 'MM/dd/yyyy',
  });

  const selectedEndDate = formatDateToString({
    date: selectedDate.endDate,
    formatOption: 'MM/dd/yyyy',
  });

  return (
    <div className="bg-popover mt-4 p-4 min-h-screen">
      <div className="max-w-xs">
        <WeekDatePicker
          label="Select week"
          className="py-[9px] h-auto w-full"
          placeholder="Select week"
          initialDate={selectedDate.startDate}
          onSubmitDate={handleSubmitDate}
          onClearDate={handleClearDate}
          resetOnInitialDate
          showArrows
          calendarStartDay={1}
        />
      </div>

      <ShiftStatsCard
        chartTitle="Weekly shift fulfillment statistic"
        chartData={chartData}
        totalShifts={shiftFullfilmentStatisticsData?.total_shifts || 0}
        selectedDate={`${selectedStartDate} - ${selectedEndDate}`}
        defaultView="chart"
        isLoading={isLoadingShiftFulfilmentStatistics}
      />
    </div>
  );
}
