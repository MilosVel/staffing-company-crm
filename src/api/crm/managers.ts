import { BaseApi } from '@/api/base/base-api';
import type { IManager } from '@/api/crm/dto/manager-dto';
import type { GlobalFilters } from '@/types';
import { createQueryString } from '@/utils/qs';

class ManagersApi extends BaseApi {
  constructor(url: string) {
    super(url);
  }

  public async getManagers(queryParams?: GlobalFilters) {
    const api = this.getAxiosInstance();

    let query = '';

    if (queryParams?.full_name) {
      query = createQueryString(queryParams);
    }

    const queryToSend = query ? `/?${query}` : `/`;

    const { data } = await api.get<IManager[]>(queryToSend);

    return data;
  }
}

export const managersApi = new ManagersApi('/crm/managers');
