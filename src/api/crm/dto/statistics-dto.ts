export interface IGetShiftFulfilmentStatisticsPayload {
  start_time: string;
  number_of_days: number;
}

export interface IShiftFullfilmentStatistics {
  shift_status: string;
  shifts_in_status_count: number;
}

export interface IGetShiftFulfilmentStatisticsResponse {
  total_shifts: number;
  shifts_in_status_count: IShiftFullfilmentStatistics[];
}
