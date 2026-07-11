create index if not exists idx_profiles_email on profiles (email);
create index if not exists idx_profiles_phone on profiles (phone);
create index if not exists idx_requests_status on requests (status);
create index if not exists idx_requests_created_at on requests (created_at);
create index if not exists idx_contracts_customer_id on contracts (customer_id);
create index if not exists idx_payments_contract_id on payments (contract_id);
create index if not exists idx_notifications_recipient_id on notifications (recipient_id);
create index if not exists idx_products_status on products (status);
