import type { IAgentOutletAccount } from '@/api/agent/dto/agent-dto';

export interface IShiftPendingRequest {
  id: number;
  manager_id: number;
  type: string;
  status: string;
  shift_id: number;
  outlet_id: number;
  manager: {
    id: number;
    title: string;
    full_name: string;
    phone_number: string;
    user: {
      id: number;
      email: string;
      user_type: string;
      is_created: boolean;
    };
    status: string;
    photo_url: string;
  };
  shift: {
    id: number;
    staffing_position_id: number;
    member_id: number;
    member_name: string;
    position_name: string;
    position_id: number;
    outlet_id: number;
    status: string;
    type: string;
    break_type: string;
    start_time: string;
    end_time: string;
    timezone: string;
    address: {
      country: string;
      state: string;
      city: string;
      zip: string;
      street: string;
      street_number: string;
      latitude: number;
      longitude: number;
      instructions: string[];
    };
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
    }[];
  };
}

export interface IShiftPendingRequestWithOutlet extends IShiftPendingRequest {
  outlet?: IAgentOutletAccount;
}

export interface IRequestReviewPayload {
  request_id: number;
  approved: boolean;
}
