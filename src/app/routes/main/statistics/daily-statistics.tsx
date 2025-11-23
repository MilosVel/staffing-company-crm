import { useMemo, useState } from 'react';

import { SingleDatePicker } from '@/components/ui/date-picker';
import { useGetShiftFulfilmentStatistics } from '@/features/statistics/api/shift-fullfilment/queries';
import { ShiftStatsCard } from '@/features/statistics/components/shift-fullfilment/shifts-stats-card';
import { createShiftStatsChart } from '@/features/statistics/utils/create-shift-stats-chart';
import {
  convertDateToOutletMidnight,
  formatDateToString,
} from '@/utils/format-date';

export function DailyStatisticsRoute() {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const {
    data: shiftFullfilmentStatisticsData,
    isLoading: isLoadingShiftFulfilmentStatistics,
  } = useGetShiftFulfilmentStatistics({
    start_time: convertDateToOutletMidnight(selectedDate),
    number_of_days: 1,
  });

  const handleClearDate = () => {
    setSelectedDate(new Date());
  };

  const handleSubmitDate = (date: Date) => {
    setSelectedDate(date);
  };

  const chartData = useMemo(() => {
    if (!shiftFullfilmentStatisticsData?.shifts_in_status_count) return [];

    return createShiftStatsChart(
      shiftFullfilmentStatisticsData.shifts_in_status_count,
      shiftFullfilmentStatisticsData.total_shifts,
    );
  }, [shiftFullfilmentStatisticsData]);

  return (
    <div className="bg-popover mt-4 p-4 min-h-screen">
      <div className="max-w-xs">
        <SingleDatePicker
          label="Select date"
          placeholder="Date"
          initialDate={selectedDate}
          onSubmitDate={handleSubmitDate}
          onClearDate={handleClearDate}
          className="py-[9px]"
          showArrows
          calendarStartDay={1}
        />
      </div>

      <ShiftStatsCard
        chartTitle="Daily shift fulfillment statistic"
        chartData={chartData}
        totalShifts={shiftFullfilmentStatisticsData?.total_shifts || 0}
        selectedDate={formatDateToString({
          date: selectedDate,
          formatOption: 'MM/dd/yyyy',
        })}
        defaultView="chart"
        isLoading={isLoadingShiftFulfilmentStatistics}
      />
    </div>
  );
}
