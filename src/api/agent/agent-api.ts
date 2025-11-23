import type {
  IAgent,
  IAgentOutletAccount,
  IAssignOutletToAgentPayload,
  ICreateAgent,
  IGetAgentPermissionsResponse,
  IGetAgentProfileStatusResponse,
  IGetAgentsListResponse,
  IUpdateAgent,
} from '@/api/agent/dto/agent-dto';
import type { ISigninPayload, ISigninResponse } from '@/api/agent/dto/auth-dto';
import { BaseApi } from '@/api/base/base-api';
import type { IOutlet } from '@/api/crm/dto/base-dto';
import type { GlobalFilters } from '@/types';
import { createQueryString } from '@/utils/qs';

class AgentApi extends BaseApi {
  constructor(url: string) {
    super(url);
  }

  public async createAgent({ full_name, role_id, status, user }: ICreateAgent) {
    const api = this.getAxiosInstance();

    const { data } = await api.post<ICreateAgent>('/', {
      full_name,
      role_id,
      status,
      user,
    });

    return data;
  }

  public async updateAgent({
    payload,
    agentId,
  }: {
    payload: IUpdateAgent;
    agentId: number;
  }) {
    const api = this.getAxiosInstance();

    const { full_name, role_id, status } = payload;

    const { data } = await api.patch<IUpdateAgent>(`/${agentId}`, {
      full_name,
      role_id,
      status,
    });

    return data;
  }

  public async deleteAgent(agentId: number) {
    const api = this.getAxiosInstance();

    await api.delete(`/?agentId=${agentId}`);
  }

  public async signin({ email, password }: ISigninPayload) {
    const api = this.getAxiosInstance({ useInterceptors: false });

    const { data } = await api.post<ISigninResponse>('/login', {
      email,
      password,
    });

    return data;
  }

  public async getCurrentAgent() {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IAgent>('/me');

    return data;
  }

  public async getAgentsList(queryParams: GlobalFilters) {
    const api = this.getAxiosInstance();

    const query = createQueryString(queryParams);

    const { data } = await api.get<IGetAgentsListResponse>(`/list?${query}`);

    return data;
  }

  public async getAgentPermissions(agentId: number) {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IGetAgentPermissionsResponse>(
      `/${agentId}/permissions`,
    );
    return data;
  }

  public async getAgentProfileStatus() {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IGetAgentProfileStatusResponse[]>(
      '/get_profile_status',
    );

    return data;
  }

  public async getAgentAssignedOutletAccounts(agentId: number) {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IAgentOutletAccount[]>(
      `/${agentId}/outlet/agent_outlet_accounts/`,
    );
    return data;
  }

  public async getAgentAvailableOutletAccounts(agentId: number) {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IAgentOutletAccount[]>(
      `/${agentId}/outlet/agent_available_outlet_accounts/`,
    );
    return data;
  }

  public async assignOutletToAgent(
    assingAgentOutletPayload: IAssignOutletToAgentPayload,
  ) {
    const api = this.getAxiosInstance();

    const { data } = await api.post(
      '/assign_outlet/',
      assingAgentOutletPayload,
    );

    return data;
  }

  public async deleteOutletFromAgentAccount({
    outletId,
    agentId,
  }: {
    outletId: number;
    agentId: number;
  }) {
    const api = this.getAxiosInstance();

    const { data } = await api.delete(`/${agentId}/outlet/${outletId}`);

    return data;
  }

  public async getAssignedOutletsForAgent(agentId: number) {
    const api = this.getAxiosInstance();
    const { data } = await api.get<IOutlet[]>(
      `/${agentId}/outlet/agent_outlet_accounts/`,
    );
    return data;
  }
  public async getAvailableOutletsForAgent(agentId: number) {
    const api = this.getAxiosInstance();
    const { data } = await api.get<IOutlet[]>(
      `/${agentId}/outlet/agent_available_outlet_accounts/`,
    );
    return data;
  }
}

export const agentApi = new AgentApi('/agent');
