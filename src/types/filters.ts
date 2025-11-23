type Filters = {
  page: number;
  page_size: number;
  role_id: string;
  status: string;
  name: string;
  full_name: string;
  business_type: string;
  outlet_status: string;
  position_id: string;
  zip: string;
  sort: string;
  member_name: string;
  is_instant_payout: string;
  start_time: string;
  has_pending_requests: string;
  order_by: string;
  shift_status: string;
};

export type GlobalFilters = Partial<Filters>;
