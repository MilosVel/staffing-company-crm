import type { IRole } from '@/api/agent/dto/roles-dto';
import type { IMainManager, IOutlet } from '@/api/crm/dto/base-dto';

export interface IManagerContactType {
  name: string;
  value: number;
}

export interface IManagerRole {
  id: number;
  name: string;
}

export interface IManager extends IMainManager {
  phone_number: string;
  user: {
    id: number;
    email: string;
    user_type: string;
    is_created: true;
  };
  photo_url: string;
}

export interface IOutletManager {
  manager: IManager;
  outlet_manager: {
    outlet_id: number;
    manager_id: number;
    role: {
      id: number;
      name: string;
    };
    contact_type: string;
    phone_number: string;
  };
}

export interface IGetOutletManagerStatuses {
  name: string;
  value: number;
}

export interface ICreateManagerPayload {
  title: string;
  full_name: string;
  email: string;
  outlet_id: number;
  role_id: number;
  contact_type: string;
  phone_number: string;
  manager_email: string;
  update_user_email: boolean;
}

export interface ICreateManagerResponse {
  manager: IManager;
  outlet_manager: IOutletManager;
}

export interface IUpdateManagerPayload {
  title: string;
  full_name: string;
  phone_number: string;
  status: number;
  id: null;
}

export interface IGetManagerOutletsResponse {
  outlet_id: number;
  manager_id: number;
  role_id: number;
  contact_type: number;
  phone_number: string;
  email: string;
  outlet: IOutlet;
  role: IRole;
}
