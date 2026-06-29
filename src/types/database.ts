export type ProductsRow = {
  id: string;
  name: string;
  price_usd: number;
  image_url: string | null;
  description: string | null;
};

export type CustomersRow = {
  id: string;
  phone: string;
  full_name: string;
  credit_tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  risk_coefficient: number;
};

export type RequestsRow = {
  id: string;
  customer_id: string;
  product_id: string;
  duration_months: number;
  down_payment_usd: number;
  total_price_usd: number;
  monthly_payment_usd: number;
  status: 'pending' | 'approved' | 'rejected';
};
