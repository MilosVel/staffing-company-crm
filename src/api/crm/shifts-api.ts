import { BaseApi } from '@/api/base/base-api';
import type { IMember } from '@/api/crm/dto/base-dto';
import type {
  IApplyBreakPayload,
  IAssignMemberToShiftPayload,
  IAssignMemberToShiftResponse,
  ICancelOrDeleteShiftPayload,
  IChangeShiftTypePayload,
  IGetAvailableMembersForShiftPayload,
  IManageShiftSettings,
  IMarkShiftAsCompletedPayload,
  ISetSpecialShiftPricePayload,
  IShift,
  IShiftsListResponse,
  IShiftStatus,
  IUnassignMemberFromShiftPayload,
  IUpdateClockInTimePayload,
  IUpdateClockOutTimePayload,
  IUpdateShiftRateChargeAndRoundupPayload,
} from '@/api/crm/dto/shifts-dto';
import type { GlobalFilters } from '@/types';

class ShiftsApi extends BaseApi {
  constructor(url: string) {
    super(url);
  }

  public async getShiftSettings() {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IManageShiftSettings>('/settings/');
    return data;
  }

  public async manageShiftConfiguration(
    shiftConfigurationPalyload: IManageShiftSettings,
  ) {
    const api = this.getAxiosInstance();
    const { data } = await api.put(`/settings/`, shiftConfigurationPalyload);
    return data;
  }

  public async getShiftsList(filters: GlobalFilters, outletId: number) {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IShiftsListResponse>('/', {
      params: {
        ...filters,
        outlet_id: outletId,
      },
    });
    return data;
  }

  public async getShiftStatuses() {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IShiftStatus[]>(`/shift_statuses`);
    return data;
  }

  public async cancelShift(payload: ICancelOrDeleteShiftPayload) {
    const api = this.getAxiosInstance();

    const { data } = await api.put(`/cancel/`, payload);
    return data;
  }

  public async markShiftAsCompleted(payload: IMarkShiftAsCompletedPayload) {
    const api = this.getAxiosInstance();
    await api.put(`/complete_shift/`, payload);
  }

  public async deleteShift(payload: ICancelOrDeleteShiftPayload) {
    const api = this.getAxiosInstance();

    const { data } = await api.put(`/delete/`, payload);
    return data;
  }

  public async changeShiftType(payload: IChangeShiftTypePayload) {
    const api = this.getAxiosInstance();

    const { data } = await api.put<IShift>(`/update_shift_type/`, payload);
    return data;
  }

  public async assignMemberToShift(payload: IAssignMemberToShiftPayload) {
    const api = this.getAxiosInstance();

    const { data } = await api.post<IAssignMemberToShiftResponse>(
      `/assign/`,
      payload,
    );
    return data;
  }

  public async unassignMemberFromShift(
    payload: IUnassignMemberFromShiftPayload,
  ) {
    const api = this.getAxiosInstance();

    await api.post(`/unassign/`, payload);
  }

  public async getAvailableMembersForShift(
    payload: IGetAvailableMembersForShiftPayload,
  ) {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IMember[]>(
      `/available_members/?outlet_id=${payload.outlet_id}&position_id=${payload.position_id}&shift_id=${payload.shift_id}`,
    );
    return data;
  }

  public async setShiftSpecialPrice(payload: ISetSpecialShiftPricePayload) {
    const api = this.getAxiosInstance();

    const { data } = await api.put<IAssignMemberToShiftPayload>(
      `/special_price/`,
      payload,
    );

    return data;
  }

  public async getShiftDetails(shift_id: number) {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IShift>(`/shift/${shift_id}`);
    return data;
  }

  public async putNoMinimumRoundupRate(
    shift_id: number,
    payload: IUpdateShiftRateChargeAndRoundupPayload,
  ) {
    const api = this.getAxiosInstance();

    const { data } = await api.put<IAssignMemberToShiftPayload>(
      `/${shift_id}/no_minimum_roundup_rate/`,
      { ...payload },
    );

    return data;
  }

  public async putNoMinimumRoundupCharge(
    shift_id: number,
    payload: IUpdateShiftRateChargeAndRoundupPayload,
  ) {
    const api = this.getAxiosInstance();

    const { data } = await api.put<IAssignMemberToShiftPayload>(
      `/${shift_id}/no_minimum_roundup_charge/`,
      { ...payload },
    );

    return data;
  }

  public async putNoShiftCharge(
    shift_id: number,
    payload: IUpdateShiftRateChargeAndRoundupPayload,
  ) {
    const api = this.getAxiosInstance();

    const { data } = await api.put<IAssignMemberToShiftPayload>(
      `/${shift_id}/no_charge/`,
      { ...payload },
    );

    return data;
  }

  public async putNoShiftRate(
    shift_id: number,
    payload: IUpdateShiftRateChargeAndRoundupPayload,
  ) {
    const api = this.getAxiosInstance();

    const { data } = await api.put<IAssignMemberToShiftPayload>(
      `/${shift_id}/no_rate/`,
      { ...payload },
    );

    return data;
  }

  public async updateClockInTime(payload: IUpdateClockInTimePayload) {
    const api = this.getAxiosInstance();

    const { data } = await api.put<IAssignMemberToShiftResponse>(
      `/update_clock_in/`,
      { ...payload },
    );

    return data;
  }

  public async updateClockOutTime(payload: IUpdateClockOutTimePayload) {
    const api = this.getAxiosInstance();

    const { data } = await api.put<IAssignMemberToShiftResponse>(
      `/update_clock_out/`,
      {
        ...payload,
      },
    );

    return data;
  }

  public async applyBreak(payload: IApplyBreakPayload) {
    const api = this.getAxiosInstance();
    const { data } = await api.post<Promise<IAssignMemberToShiftResponse>>(
      '/set_break_manually/',
      payload,
    );
    return data;
  }
}

export const shiftsApi = new ShiftsApi('/crm/shifts');
