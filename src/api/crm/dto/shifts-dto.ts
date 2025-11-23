export interface IManageShiftSettings {
  min_shift_length_in_minutes: number;
  max_shift_length_in_minutes: number;
  minimum_withdrawal_time_in_minutes: number;
  early_clock_in_enabled_in_minutes: number;
  late_clock_in_enabled_in_minutes: number;
  auto_clock_out_after_shift_in_minutes: number;
  clock_out_enabled_outside_geofence_in_meters: number;
  position_tracking_freq_on_shift_in_minutes: number;
  geofence: boolean;
  payroll_day: string;
  standard_instant_fee_percent: number;
}

export interface IShiftAddress {
  country: string;
  state: string;
  city: string;
  zip: string;
  street: string;
  street_number: string;
  latitude: number;
  longitude: number;
}

export interface IShift {
  id: number;
  status: string;
  type: string;
  shift_hours: {
    start_time: string;
    end_time: string;
    timezone: string;
    is_overnight: boolean;
  };
  is_overnight: boolean;
  break_type: string;
  break_duration_in_minutes: number;
  break_after_work_period_in_minutes: number;
  address: IShiftAddress;
  location: {
    latitude: number;
    longitude: number;
    location_type: string;
    location_instructions: string;
    parking_type: string;
  };
  primary_contact: {
    id: number;
    full_name: string;
    phone_number: string;
    photo_url: string;
  };
  secondary_contact: {
    id: number;
    full_name: string;
    phone_number: string;
    photo_url: string;
  };
  member: {
    id: number;
    first_name: string;
    middle_name: string;
    last_name: string;
    photo_url: string;
    phone: string;
  };
  position: {
    position_id: number;
    position_name: string;
    hourly_rate: number;
    status: string;
    apparel_style_id: number;
    apparel_style_name: string;
    apparel_footwear_id: number;
    apparel_footwear_name: string;
    apparel_upper_id: number;
    apparel_upper_name: string;
    apparel_lower_id: number;
    apparel_lower_name: string;
    instructions: string;
    requisites: string;
    apparel_description: string | null;
    apparel_from_description: boolean;
  };
  rate: {
    hourly_rate: number;
    hourly_charge: number;
    price_type: string;
  };
  outlet: {
    id: number;
    name: string;
    company_logo_url: string;
  };
  clock_in_time: string | null;
  soft_clock_in_time: string;
  clock_out_time: string | null;
  soft_clock_out_time: string;
  total_break_in_minutes: number | null;
  breaks: Array<{
    start: string;
    end: string;
  }>;
  geofence_radius_in_meters: number | null;
  instant_payment: boolean;
  pending_requests: number;
  price_type: string | null;
  no_rate: boolean;
  no_charge: boolean;
  no_minimum_roundup_rate: boolean;
  no_minimum_roundup_charge: boolean;
}

export interface IShiftsListResponse {
  shift_list: IShift[];
  page: number;
  page_size: number;
  total_pages: number;
}

export interface IShiftStatus {
  name: string;
  value: string;
}

export interface ICancelOrDeleteShiftPayload {
  shift_id: number;
  outlet_id: number;
  reason: string;
}
export interface IMarkShiftAsCompletedPayload {
  shift_id: number;
  outlet_id: number;
  reason: string;
  is_instant_payout: boolean;
}

export interface IChangeShiftTypePayload {
  shift_id: number;
  outlet_id: number;
  comment: string;
  type: string;
}

export interface IGetAvailableMembersForShiftPayload {
  shift_id: number;
  outlet_id: number;
  position_id: number;
}

export interface IAssignMemberToShiftPayload {
  shift_id: number;
  member_id: number;
  is_special: boolean;
  special_shift_rate: number | null;
  special_shift_charge: number | null;
}

export interface IUnassignMemberFromShiftPayload {
  shift_id: number;
  member_id: number;
}

export interface ISetSpecialShiftPricePayload {
  shift_id: number;
  special_shift_rate: number;
  special_shift_charge: number;
}

export interface IAssignMemberToShiftResponse {
  id: number;
  staffing_position_id: number;
  member_id: number;
  member_name: string;
  position_id: number;
  outlet_id: number;
  status: string;
  type: string;
  break_type: string;
  start_time: string;
  end_time: string;
  timezone: string;
  address: IShiftAddress;
  time_updated: boolean;
  position_changed: boolean;
  type_changed: boolean;
  is_overnight: boolean;
  break_duration_in_minutes: number;
  break_after_work_period_in_minutes: number;
  geofence_radius_in_meters: number;
  clock: {
    clock_in_time: string;
    clock_out_time: string;
  };
  members: {
    member_id: number;
    member_name: string;
    price_type: string;
    hourly_rate: number;
    hourly_charge: number;
  }[];
  hourly_rate: number;
  hourly_charge: number;
  price_type: string;
}

export interface IUpdateShiftRateChargeAndRoundupPayload {
  reason: string | null;
  value: boolean;
}

export interface IUpdateClockInTimePayload {
  shift_id: number;
  outlet_id: number;
  clock_in_time: string;
  reason: string;
}

export interface IUpdateClockOutTimePayload {
  shift_id: number;
  outlet_id: number;
  clock_out_time: string;
  reason: string;
}

export interface IApplyBreakPayload {
  shift_id: number;
  outlet_id: number;
  apply_break: boolean;
  reason: string;
}
