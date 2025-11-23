import { BaseApi } from '@/api/base/base-api';
import type { IOutlet } from '@/api/crm/dto/base-dto';
import type { IManager, IOutletManager } from '@/api/crm/dto/manager-dto';
import type {
  IAssignMembersPositionToOutletPayload,
  ICreateOutletPayload,
  IDeleteOutletPositionPayload,
  IGetMemberOutletPositionGroupsResponse,
  IGetOutletListResponse,
  IGetOutletMembersResponse,
  IGetOutletPositionsResponse,
  IManageOutletPositionPayload,
  IOutletBusinessType,
  IOutletStatus,
  IUpdateOutletPayload,
} from '@/api/crm/dto/outlet-dto';
import type { GlobalFilters } from '@/types';
import { createQueryString } from '@/utils/qs';

class OutletApi extends BaseApi {
  constructor(url: string) {
    super(url);
  }

  public async getOutletList(queryParams: GlobalFilters) {
    const api = this.getAxiosInstance();

    const query = createQueryString(queryParams);

    const { data } = await api.get<IGetOutletListResponse>(`/list?${query}`);

    return data;
  }

  public async getOutletStatus() {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IOutletStatus[]>('/statuses');

    return data;
  }

  public async getOutletBusinessTypes() {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IOutletBusinessType[]>('/types');

    return data;
  }

  public async createOutlet({
    company_id,
    type,
    status,
    name,
    country,
    state,
    city,
    zip,
    street,
    street_number,
    latitude,
    longitude,
    phone_number,
    email,
    timezone,
    week_start_day,
    geofence_radius_in_meters,
    min_shift_length_in_minutes,
    max_shift_length_in_minutes,
    default_min_shift_length,
    default_max_shift_length,
    break_duration_in_minutes,
    break_after_work_period_in_minutes,
    break_type,
    invoice_day,
  }: ICreateOutletPayload) {
    const api = this.getAxiosInstance();

    const { data } = await api.post<IOutlet>('/', {
      company_id,
      type,
      status,
      name,
      country,
      state,
      city,
      zip,
      street,
      street_number,
      latitude,
      longitude,
      phone_number,
      email,
      timezone,
      week_start_day,
      geofence_radius_in_meters,
      min_shift_length_in_minutes,
      max_shift_length_in_minutes,
      default_min_shift_length,
      default_max_shift_length,
      break_duration_in_minutes,
      break_after_work_period_in_minutes,
      break_type,
      invoice_day,
    });

    return data;
  }

  public async updateOutlet({
    payload,
    outletId,
  }: {
    payload: Partial<IUpdateOutletPayload>;
    outletId: number;
  }) {
    const api = this.getAxiosInstance();

    const {
      company_id,
      type,
      status,
      name,
      country,
      state,
      city,
      zip,
      street,
      street_number,
      latitude,
      longitude,
      phone_number,
      email,
      timezone,
      week_start_day,
      invoice_day,
      geofence_radius_in_meters,
      max_shift_length_in_minutes,
      min_shift_length_in_minutes,
      week_start_day_update_reason,
      default_max_shift_length,
      default_min_shift_length,
      break_duration_in_minutes,
      break_after_work_period_in_minutes,
      break_type,
    } = payload;

    const { data } = await api.patch<IOutlet>(`/${outletId}`, {
      company_id,
      type,
      status,
      name,
      country,
      state,
      city,
      zip,
      street,
      street_number,
      latitude,
      longitude,
      phone_number,
      email,
      timezone,
      week_start_day,
      invoice_day,
      geofence_radius_in_meters,
      max_shift_length_in_minutes,
      min_shift_length_in_minutes,
      week_start_day_update_reason,
      default_max_shift_length,
      default_min_shift_length,
      break_duration_in_minutes,
      break_after_work_period_in_minutes,
      break_type,
    });

    return data;
  }

  public async getOutletDetails(outletId: number) {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IOutlet>(`/${outletId}/`);

    return data;
  }

  public async getOutletManagers(outletId: number) {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IOutletManager[]>(`/${outletId}/managers`);

    return data;
  }

  public async getOutletAvailableManagers(outletId: number) {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IManager[]>(
      `/${outletId}/available_managers`,
    );

    return data;
  }

  public async getOutletMemberPositionGroups(outletId: number) {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IGetMemberOutletPositionGroupsResponse>(
      `/${outletId}/member_position_groups`,
    );

    return data;
  }

  public async getOutletPositions(outletId: number, filters: GlobalFilters) {
    const api = this.getAxiosInstance();

    const query = createQueryString(filters);

    const { data } = await api.get<IGetOutletPositionsResponse>(
      `/${outletId}/positions/?${query}`,
    );

    return data;
  }

  public async manageOutletPosition({
    outletId,
    payload,
  }: {
    outletId: number;
    payload: IManageOutletPositionPayload;
  }) {
    const api = this.getAxiosInstance();

    await api.put<Promise<void>>(`/${outletId}/positions/`, payload);
  }

  public async deleteOutletPosition({
    outletId,
    payload,
  }: {
    outletId: number;
    payload: IDeleteOutletPositionPayload;
  }) {
    const api = this.getAxiosInstance();

    await api.delete<Promise<void>>(
      `/${outletId}/positions/?position_ids=${payload.position_id}`,
    );
  }

  public async deleteOutletManager({
    outletId,
    managerId,
  }: {
    outletId: number;
    managerId: number;
  }) {
    const api = this.getAxiosInstance();

    await api.delete<Promise<void>>(`/${outletId}/remove_manager/${managerId}`);
  }

  public async getOutletAssignedMembers(
    outletId: number,
    filters: GlobalFilters,
  ) {
    const api = this.getAxiosInstance();

    const query = createQueryString(filters);

    const { data } = await api.get<IGetOutletMembersResponse>(
      `/${outletId}/members/position_assigned_members?${query}`,
    );

    return data;
  }

  public async getOutletCandidateMembers(
    outletId: number,
    filters: GlobalFilters,
  ) {
    const api = this.getAxiosInstance();

    const query = createQueryString(filters);

    const { data } = await api.get<IGetOutletMembersResponse>(
      `/${outletId}/members/position_candidate_members?${query}`,
    );

    return data;
  }

  public async assignMembersPositionToOutlet({
    outletId,
    payload,
  }: {
    payload: IAssignMembersPositionToOutletPayload;
    outletId: number;
  }) {
    const api = this.getAxiosInstance();
    await api.post(`/${outletId}/members/assign_positions`, payload);
  }

  public async getOutletSpecialDates(outletId: string) {
    const api = this.getAxiosInstance();
    const { data } = await api.get<string[]>(`/${outletId}/special_dates/`);
    return data;
  }

  public async deleteOutletSpecialDate({
    outletId,
    specialDateToDelete,
  }: {
    outletId: string;
    specialDateToDelete: string;
  }) {
    const api = this.getAxiosInstance();
    await api.delete(`/${outletId}/special_dates/${specialDateToDelete}/`);
  }

  public async deleteAllOutletSpecialDates({ outletId }: { outletId: string }) {
    const api = this.getAxiosInstance();
    await api.delete(`/${outletId}/special_dates/`);
  }

  public async addOutletSpecialDates({
    outletId,
    addSpecialDatesPayload,
  }: {
    outletId: string;
    addSpecialDatesPayload: string[];
  }) {
    const api = this.getAxiosInstance();
    await api.post<Promise<void>>(
      `/${outletId}/special_dates/`,
      addSpecialDatesPayload,
    );
  }
  public async getManagerPhotoUploadUrl(managerId: number) {
    const api = this.getAxiosInstance();

    const { data } = await api.get<string>(
      `manager/photo_auth/?manager_id=${managerId}`,
    );

    return data;
  }
}

export const outletApi = new OutletApi('/crm/outlet');
