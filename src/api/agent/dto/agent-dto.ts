import type { IPermission } from '@/api/agent/dto/auth-dto';
import type { IRole } from '@/api/agent/dto/roles-dto';
import type { IMainManager } from '@/api/crm/dto/base-dto';

export interface IGetAgentsListResponse {
  agents: IAgent[];
  page: number;
  page_size: number;
  total_pages: number;
}

export interface IAgent {
  id: number;
  full_name: string;
  status: string;
  role: IRole;
  user: IUser;
  created_at: string;
}

interface IUser {
  id: number;
  email: string;
}

export interface ICreateAgent {
  full_name: string;
  role_id: number;
  status: string;
  user: {
    email: string;
  };
}

export interface IGetAgentPermissionsResponse {
  id: number;
  role_name: string;
  permissions: IPermission[];
}

export interface IUpdateAgent {
  full_name: string;
  role_id: number;
  status: string;
}

export interface IGetAgentProfileStatusResponse {
  id: string;
  name: string;
}

export interface IAgentOutletAccount {
  id: number;
  company_id: number;
  type: string;
  status: string;
  name: string;
  state: string;
  city: string;
  zip: string;
  street: string;
  street_number: string;
  latitude: number;
  longitude: number;
  timezone: string;
  phone_number: string;
  email: string;
  week_start_day: string;
  break_type: string;
  default_min_shift_length: boolean;
  default_max_shift_length: boolean;
  geofence_radius_in_meters: number;
  break_duration_in_minutes: number;
  break_after_work_period_in_minutes: number;
  min_shift_length_in_minutes: number;
  max_shift_length_in_minutes: number;
  created_at: string;
  company: {
    id: number;
    name: string;
    logo_url: string;
  };
  main_manager: IMainManager;
}
export interface IAssignOutletToAgentPayload {
  outlet_id: number;
  agent_id: number;
}
