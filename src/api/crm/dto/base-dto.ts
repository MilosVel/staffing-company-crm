import type { ICompany } from '@/api/crm/dto/company-dto';

export interface IMainManager {
  id: number;
  title: string;
  full_name: string;
  phone_number: string;
  status: string;
}

export interface IOutlet {
  id: number;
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
  created_at: string;
  email: string;
  company: ICompany;
  main_managers: IMainManager[] | null;
  timezone: string;
  week_start_day: string;
  invoice_day: string;
  geofence_radius_in_meters: number;
  min_shift_length_in_minutes: number;
  max_shift_length_in_minutes: number;
  default_min_shift_length: boolean;
  default_max_shift_length: boolean;
  break_type: string;
  break_duration_in_minutes?: number;
  break_after_work_period_in_minutes?: number;
}

export interface IPosition {
  id: number;
  name: string;
}

export interface IMemberPosition {
  member_id: number;
  position_id: number;
  is_primary: boolean;
  position: IPosition;
}

export interface IMember {
  id: number;
  first_name: string;
  last_name: string;
  status: string;
  middle_name: string;
  birth_date: string;
  email: string;
  phone: string;
  zip: string;
  country: string;
  rating: number;
  photo_url: string;
  status_reason: string;
  instant_payments: string;
  positions: IMemberPosition[];
}
