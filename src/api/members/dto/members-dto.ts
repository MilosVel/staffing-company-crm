import type { IMember, IPosition } from '@/api/crm/dto/base-dto';
import type { IShift } from '@/api/crm/dto/shifts-dto';

export interface IMembersListResponse {
  members: IMember[];
  page: number;
  page_size: number;
  total_pages: number;
}

export interface IManageInstantPaymentPayload {
  value: string;
  member_id: string;
}
export interface IReasonForBlocking {
  id: number;
  name: string;
}
export interface IBlockMemberPayload {
  member_id: number;
  reason: string;
}
export interface IUnblockMemberPayload {
  member_id: number;
  reason: string;
}
export interface IVerifyMemberPayload {
  member_id: number;
}
export interface IMemberStatus {
  id: string;
  name: string;
}

export interface ICreatePositionPayload {
  id: null;
  name: string;
}

export interface IPositionsListResponse {
  positions: IPosition[];
  page: number;
  page_size: number;
  total_pages: number;
}

export interface IManageMemberOutletPositionPrice {
  outlet_id: number;
  member_id: number;
  position_id: number;
  position: {
    id: number;
    name: string;
  };
  id: number;
  hourly_rate: number;
  special_hourly_rate: number;
  hourly_charge: number;
  special_hourly_charge: number;
  future_hourly_rate: number;
  future_hourly_rate_valid_from: string;
  future_special_hourly_rate: number;
  future_special_hourly_rate_valid_from: string;
  future_hourly_charge: number;
  future_hourly_charge_valid_from: string;
  future_special_hourly_charge: number;
  future_special_hourly_charge_valid_from: string;
  outlet_name: string;
  outlet_timezone: string;
}
export interface ICreteAndUpdateOutletPositionPayload {
  outlet_id: number;
  member_id: number;
  position_id: number;
  hourly_rate: number;
  special_hourly_rate: number;
  hourly_charge: number;
  special_hourly_charge: number;
  hourly_rate_valid_from: string;
  hourly_charge_valid_from: string;
  special_hourly_rate_valid_from: string;
  special_hourly_charge_valid_from: string;
}

export interface IDeleteMemberPositionWithRatePayload {
  member_id: number;
  position_id: number;
}

export interface IGetPositionsResponse {
  positions: IPosition[];
  page: number;
  page_size: number;
  total_pages: number;
}

export interface IDeleteMemberOutletPositionPayload {
  member_id: number;
  position_id: number;
  outlet_id: number;
}

export interface IManageMemberPositionGroupPayload {
  member_id: number;
  outlet_id: number;
  position_id: number;
}

export interface IAddPositionToMemberPayload {
  position_id: number;
  is_primary: boolean;
}

export interface IAddPositionToMemberResponse {
  member_id: number;
  position_id: number;
  is_primary: boolean;
  position: IPosition;
  id: number;
}

export interface IGetMemberOutletPositionPayload {
  member_id: string;
  outlet_id: string;
}

export interface IUpdateMemberLocationPayload {
  member_id: number;
  zip: string;
  country: string;
}

export interface IMemberSpecialPrice {
  hourly_charge: number;
  hourly_rate: number;
  member_id: number;
  shift: IShift;
}

export interface IMemberSpecialPricesHistoryResponse {
  special_prices: IMemberSpecialPrice[];
  page: number;
  page_size: number;
  total_pages: number;
}
