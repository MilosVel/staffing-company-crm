import { BaseApi } from '@/api/base/base-api';
import type {
  ICreateManagerPayload,
  ICreateManagerResponse,
  IGetManagerOutletsResponse,
  IGetOutletManagerStatuses,
  IManagerContactType,
  IManagerRole,
  IUpdateManagerPayload,
} from '@/api/crm/dto/manager-dto';

class ManagerApi extends BaseApi {
  constructor(url: string) {
    super(url);
  }

  public async getManagerRoles() {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IManagerRole[]>('/roles');

    return data;
  }

  public async getManagerStatuses() {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IGetOutletManagerStatuses[]>('/statuses');

    return data;
  }

  public async createManager({
    title,
    full_name,
    email,
    outlet_id,
    role_id,
    contact_type,
    phone_number,
    manager_email,
    update_user_email,
  }: ICreateManagerPayload) {
    const api = this.getAxiosInstance();

    const { data } = await api.post<ICreateManagerResponse>('/', {
      title,
      full_name,
      email,
      outlet_id,
      role_id,
      contact_type,
      phone_number,
      manager_email,
      update_user_email,
    });

    return data;
  }

  public async updateManager({
    payload,
    managerId,
  }: {
    payload: IUpdateManagerPayload;
    managerId: number;
  }) {
    const api = this.getAxiosInstance();

    const { title, full_name, phone_number, status, id } = payload;

    const { data } = await api.patch<IUpdateManagerPayload>(`/${managerId}`, {
      title,
      full_name,
      status,
      phone_number,
      id,
    });

    return data;
  }

  public async deleteManager(managerId: number) {
    const api = this.getAxiosInstance();

    await api.delete(`/${managerId}`);
  }

  public async getManagerContactTypes() {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IManagerContactType[]>('/contact_types');

    return data;
  }

  public async getManagerOutlets(managerId: number) {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IGetManagerOutletsResponse[]>(
      `/${managerId}/outlets`,
    );

    return data;
  }
}

export const managerApi = new ManagerApi('/crm/manager');
