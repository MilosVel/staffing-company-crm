import { BaseApi } from '@/api/base/base-api';
import type {
  IRequestReviewPayload,
  IShiftPendingRequest,
} from '@/api/crm/dto/client-dto';

class ClientApi extends BaseApi {
  constructor(url: string) {
    super(url);
  }

  public async getPendingRequests(requestType: string) {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IShiftPendingRequest[]>(
      `/pending_requests/?request_type=${requestType}`,
    );

    return data;
  }

  public async requestReview(payload: IRequestReviewPayload) {
    const api = this.getAxiosInstance();

    const { data } = await api.post<IShiftPendingRequest>(
      '/request_review/',
      payload,
    );

    return data;
  }
}

export const clientApi = new ClientApi('/crm/client');
