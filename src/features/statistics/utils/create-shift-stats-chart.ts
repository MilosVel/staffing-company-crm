import type { IShiftFullfilmentStatistics } from '@/api/crm/dto/statistics-dto';
import { getShiftChartColor } from '@/features/statistics/utils/get-shift-cart-color';

const createStatusItem = (status: string, value: number, total: number) => ({
  status,
  value,
  percentage: total > 0 ? ((value / total) * 100).toFixed(1) : '0',
  color: getShiftChartColor(status),
});

export function createShiftStatsChart(
  shiftsData: IShiftFullfilmentStatistics[],
  totalShifts: number,
) {
  return shiftsData.map((item) =>
    createStatusItem(
      item.shift_status,
      item.shifts_in_status_count,
      totalShifts,
    ),
  );
}
