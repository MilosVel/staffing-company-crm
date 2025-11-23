import { BaseApi } from '@/api/base/base-api';
import type {
  IGetShiftFulfilmentStatisticsPayload,
  IGetShiftFulfilmentStatisticsResponse,
} from '@/api/crm/dto/statistics-dto';

class StatisticsApi extends BaseApi {
  constructor(url: string) {
    super(url);
  }

  public async getShiftFulfilmentStatistics(
    payload: IGetShiftFulfilmentStatisticsPayload,
  ) {
    const api = this.getAxiosInstance();

    const { start_time, number_of_days } = payload;

    const { data } = await api.get<IGetShiftFulfilmentStatisticsResponse>(
      `/shifts_statuses/?start_time=${start_time}&number_of_days=${number_of_days}`,
    );

    return data;
  }
}

export const statisticsApi = new StatisticsApi('/crm/statistics');
