import { BaseApi } from '@/api/base/base-api';
import type { IMember, IOutlet, IPosition } from '@/api/crm/dto/base-dto';
import type {
  IAddPositionToMemberPayload,
  IAddPositionToMemberResponse,
  IBlockMemberPayload,
  ICreatePositionPayload,
  ICreteAndUpdateOutletPositionPayload,
  IDeleteMemberOutletPositionPayload,
  IGetMemberOutletPositionPayload,
  IManageInstantPaymentPayload,
  IManageMemberOutletPositionPrice,
  IManageMemberPositionGroupPayload,
  IMemberSpecialPricesHistoryResponse,
  IMemberStatus,
  IMembersListResponse,
  IPositionsListResponse,
  IReasonForBlocking,
  IUnblockMemberPayload,
  IUpdateMemberLocationPayload,
  IVerifyMemberPayload,
} from '@/api/members/dto/members-dto';
import type { GlobalFilters } from '@/types';
import { createQueryString } from '@/utils/qs';

export const reasonsForBlocking: IReasonForBlocking[] = [
  { id: 1, name: 'Violation of terms of service' },
  { id: 2, name: 'Fake account' },
  { id: 3, name: 'Fraudulent activity' },
  { id: 4, name: 'Unauthorized access attempt' },
  { id: 5, name: 'Suspicious behavior' },
];

class MembersApi extends BaseApi {
  constructor(url: string) {
    super(url);
  }

  public async manageInstantPayment(payload: IManageInstantPaymentPayload) {
    const api = this.getAxiosInstance();
    const { data } = await api.post<IMember>(`/set-instant-payments`, payload);
    return data;
  }

  public async getMembersList(queryParams: GlobalFilters) {
    const api = this.getAxiosInstance();
    const { sort, ...restParams } = queryParams;
    const query = createQueryString(restParams);

    const { data } = await api.get<IMembersListResponse>(`/?${query}&${sort}`);
    return data;
  }

  public async getMemberDetails(memberId: number) {
    const api = this.getAxiosInstance();
    const { data } = await api.get<IMember>(`/${memberId}/details`);
    return data;
  }

  public async getMemberStatuses() {
    const api = this.getAxiosInstance();
    const { data } = await api.get<IMemberStatus[]>(`/statuses`);
    return data;
  }

  public async getReasonsForBlocking() {
    // const api = this.getAxiosInstance();
    // const { data } = await api.get<IReasonForBlocking>(
    //   `/ reasons -for-blocking / `,
    // );
    // return data;

    return Promise.resolve(reasonsForBlocking);
  }

  public async blockMember(blockMemberPayload: IBlockMemberPayload) {
    const api = this.getAxiosInstance();
    const { data } = await api.post<IMember>('/block', blockMemberPayload);
    return data;
  }
  public async unblockMember(unblockMemberPayload: IUnblockMemberPayload) {
    const api = this.getAxiosInstance();
    const { data } = await api.post<IMember>('/unblock', unblockMemberPayload);
    return data;
  }

  public async deleteMember(memberId: number) {
    const api = this.getAxiosInstance();
    const { data } = await api.delete<string>(`/${memberId}/`);
    return data;
  }

  public async verifyMember(verifyMemberPayload: IVerifyMemberPayload) {
    const api = this.getAxiosInstance();
    const { data } = await api.post<IMember>('/verify', verifyMemberPayload);
    return data;
  }

  public async getPositions(queryParams: GlobalFilters) {
    const api = this.getAxiosInstance();
    const query = createQueryString(queryParams);
    const { data } = await api.get<IPositionsListResponse>(
      `/positions?${query}`,
    );
    return data;
  }

  public async createPosition(payload: ICreatePositionPayload) {
    const api = this.getAxiosInstance();
    const { data } = await api.put<IPosition>(`/position`, payload);
    return data;
  }

  public async deletePosition({ positionId }: { positionId: number }) {
    const api = this.getAxiosInstance();
    await api.delete(`/position/${positionId}`);
  }

  public async getMemberOutletPositionsPrices(memberId: string) {
    const api = this.getAxiosInstance();
    const { data } = await api.get<IManageMemberOutletPositionPrice[]>(
      `/${memberId}/outlet_position_prices`,
    );
    return data;
  }

  public async getMemberAvailablePositions(memberId: number) {
    const api = this.getAxiosInstance();
    const { data } = await api.get<IPosition[]>(
      `/${memberId}/available_positions`,
    );
    return data;
  }

  public async deleteMemberPosition({
    memberId,
    positionId,
  }: {
    memberId: number;
    positionId: number;
  }) {
    const api = this.getAxiosInstance();
    await api.delete(`/${memberId}/position/${positionId}`);
  }

  public async addPositionToMember({
    payload,
    memberId,
  }: {
    payload: IAddPositionToMemberPayload;
    memberId: number;
  }) {
    const api = this.getAxiosInstance();
    await api.put<IAddPositionToMemberResponse>(
      `/${memberId}/position/`,
      payload,
    );
  }

  public async manageMemberOutletPosition(
    positionRatePayload: ICreteAndUpdateOutletPositionPayload,
  ) {
    const { member_id, ...payload } = positionRatePayload;
    const api = this.getAxiosInstance();
    await api.put<IManageMemberOutletPositionPrice>(
      `/${member_id}/outlet_position_prices`,
      payload,
    );
  }

  public async addMemberToPositionGroup({
    member_id,
    outlet_id,
    position_id,
  }: IManageMemberPositionGroupPayload) {
    const api = this.getAxiosInstance();
    const { data } = await api.put<{ member_id: number }>(
      `/${member_id}/outlet_position_prices`,
      {
        outlet_id,
        position_id,
      },
    );

    return data;
  }

  public async getMemberSpecialPriceHistory(
    member_id: number,
    queryParams: GlobalFilters,
  ) {
    const api = this.getAxiosInstance();

    const query = createQueryString(queryParams);

    const { data } = await api.get<IMemberSpecialPricesHistoryResponse>(
      `/${member_id}/special-prices-history?${query}`,
    );
    return data;
  }

  public async deleteMemberFromPositionGroup({
    member_id,
    outlet_id,
    position_id,
  }: IManageMemberPositionGroupPayload) {
    const api = this.getAxiosInstance();
    await api.delete(
      `/${member_id}/outlet_position_prices?position_id=${position_id}&outlet_id=${outlet_id}`,
    );
  }

  public async deleteMemberOutletPosition({
    member_id,
    position_id,
    outlet_id,
  }: IDeleteMemberOutletPositionPayload) {
    const api = this.getAxiosInstance();
    await api.delete(
      `/${member_id}/outlet_position_prices?member_id=${member_id}&position_id=${position_id}&outlet_id=${outlet_id}`,
    );
  }

  public async getMemberOutletPositions({
    member_id,
    outlet_id,
  }: IGetMemberOutletPositionPayload) {
    const api = this.getAxiosInstance();
    const { data } = await api.get<IPosition[]>(
      `${member_id}/${outlet_id}/positions`,
    );
    return data;
  }

  public async getMemberOutlets(member_id: string) {
    const api = this.getAxiosInstance();
    const { data } = await api.get<IOutlet[]>(`/${member_id}/outlets`);
    return data;
  }

  public async editMemberLocation({
    member_id,
    zip,
    country,
  }: IUpdateMemberLocationPayload) {
    const api = this.getAxiosInstance();
    const { data } = await api.patch<IMember[]>(`/${member_id}`, {
      zip,
      country,
    });
    return data;
  }
}

export const membersApi = new MembersApi('/crm/members');
