import type { IMemberPosition, IOutlet } from '@/api/crm/dto/base-dto';

export interface IGetOutletListResponse {
  outlets: IOutlet[];
  page: number;
  page_size: number;
  total_pages: number;
}

export interface IOutletStatus {
  value: string;
  name: string;
}

export interface IOutletBusinessType {
  value: number;
  name: string;
}

export interface ICreateOutletPayload {
  company_id: number;
  type: string;
  status: string;
  name: string;
  country: string;
  state: string;
  city: string;
  zip: string;
  street: string;
  street_number: string;
  latitude: number;
  longitude: number;
  phone_number: string;
  email: string;
  timezone: string;
  week_start_day: string;
  geofence_radius_in_meters: number;
  min_shift_length_in_minutes: number | null;
  max_shift_length_in_minutes: number | null;
  default_min_shift_length: boolean;
  default_max_shift_length: boolean;
  break_type: string;
  break_duration_in_minutes?: number;
  break_after_work_period_in_minutes?: number;
  invoice_day: string;
}

export interface IUpdateOutletPayload {
  company_id: number;
  type: string;
  status: string;
  name: string;
  country: string;
  state: string;
  city: string;
  zip: string;
  street: string;
  street_number: string;
  latitude: number;
  longitude: number;
  phone_number: string;
  email: string;
  timezone: string;
  week_start_day: string;
  invoice_day: string;
  geofence_radius_in_meters: number;
  default_min_shift_length: boolean;
  default_max_shift_length: boolean;
  min_shift_length_in_minutes: number | null;
  max_shift_length_in_minutes: number | null;
  week_start_day_update_reason: string;
  break_type: string;
  break_duration_in_minutes?: number;
  break_after_work_period_in_minutes?: number;
}

export interface IOutletPosition {
  outlet_id: number;
  position_id: number;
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
  position: {
    id: number;
    name: string;
  };
  id: number;
}

export interface IGetOutletPositionsResponse {
  outlet_positions: IOutletPosition[];
  page: number;
  page_size: number;
  total_pages: number;
}

export interface IManageOutletPositionPayload {
  position_prices: {
    position_id: number;
    hourly_rate: number;
    special_hourly_rate: number;
    hourly_charge: number;
    special_hourly_charge: number;
    hourly_rate_valid_from: string;
    hourly_charge_valid_from: string;
    special_hourly_rate_valid_from: string;
    special_hourly_charge_valid_from: string;
  }[];
}

export interface IDeleteOutletPositionPayload {
  position_id: number;
}

export interface IMemberGroupItem {
  id: number;
  first_name: string;
  last_name: string;
  status: string;
  middle_name: string | null;
  birth_date: string;
  email: string;
  phone: string;
  zip: string;
  rating: number;
  photo_url: string;
  status_reason: null | string;
  instant_payments: string;
  positions: IMemberPosition[] | null;
}

export interface IOutletMemberPosition {
  member_position: IMemberPosition;
  active_in_outlet: boolean;
}

export interface IOutletMember {
  member_id: number;
  member_name: string;
  photo_url: string | null;
  outlet_member_positions: IOutletMemberPosition[];
}

export interface IGetOutletMembersResponse {
  member_outlet_positions: IOutletMember[];
  page: number;
  page_size: number;
  total_pages: number;
}

export interface IGetMemberOutletPositionGroupsResponse {
  [key: string]: IMemberGroupItem[];
}

export interface IAssignMembersPositionToOutletPayload {
  member_positions_list: {
    member_id: number;
    position_ids: number[];
  }[];
}
