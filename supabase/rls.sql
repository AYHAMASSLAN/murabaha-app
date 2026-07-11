alter table profiles enable row level security;
alter table employees enable row level security;
alter table products enable row level security;
alter table product_categories enable row level security;
alter table requests enable row level security;
alter table contracts enable row level security;
alter table payments enable row level security;
alter table exchange_rates enable row level security;
alter table notifications enable row level security;
alter table settings enable row level security;

create policy if not exists profiles_customer_select on profiles
    for select using (auth.uid()::text = id::text);

create policy if not exists profiles_customer_update on profiles
    for update using (auth.uid()::text = id::text);

create policy if not exists requests_customer_select on requests
    for select using (customer_id::text = auth.uid()::text);

create policy if not exists requests_customer_insert on requests
    for insert with check (customer_id::text = auth.uid()::text);

create policy if not exists contracts_customer_select on contracts
    for select using (customer_id::text = auth.uid()::text);

create policy if not exists payments_customer_select on payments
    for select using (contract_id in (
        select id from contracts where customer_id::text = auth.uid()::text
    ));

create policy if not exists notifications_customer_select on notifications
    for select using (recipient_id::text = auth.uid()::text);

create policy if not exists requests_employee_select on requests
    for select using (auth.jwt() ->> 'role' in ('employee', 'admin'));

create policy if not exists requests_employee_update on requests
    for update using (auth.jwt() ->> 'role' in ('employee', 'admin'));

create policy if not exists contracts_employee_insert on contracts
    for insert with check (auth.jwt() ->> 'role' in ('employee', 'admin'));

create policy if not exists contracts_employee_select on contracts
    for select using (auth.jwt() ->> 'role' in ('employee', 'admin'));

create policy if not exists products_employee_select on products
    for select using (auth.jwt() ->> 'role' in ('employee', 'admin'));

create policy if not exists product_categories_employee_select on product_categories
    for select using (auth.jwt() ->> 'role' in ('employee', 'admin'));

create policy if not exists settings_admin_all on settings
    for all using (auth.jwt() ->> 'role' = 'admin') with check (auth.jwt() ->> 'role' = 'admin');

create policy if not exists admin_full_access on profiles
    for all using (auth.jwt() ->> 'role' = 'admin') with check (auth.jwt() ->> 'role' = 'admin');
