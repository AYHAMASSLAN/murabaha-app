export interface Customer {
  id: string;
  phone: string;
  full_name: string;
  credit_tier: string;
  risk_coefficient: number;
  created_at?: string;
}
