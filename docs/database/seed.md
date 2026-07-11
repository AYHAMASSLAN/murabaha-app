# Seed Data for Development

The seed data below is intentionally small and safe for local development.

## 1. Admin

```sql
insert into admins (name, phone, is_active)
values ('System Admin', '+963900000001', true);
```

## 2. Employees

```sql
insert into employees (full_name, phone, role, is_active)
values
  ('Sara Khaled', '+963900000002', 'manager', true),
  ('Omar Nasser', '+963900000003', 'agent', true);
```

## 3. Product Categories

```sql
insert into product_categories (name, slug, base_guarantee_usd, category_boost_percent, profit_margin_6m, profit_margin_12m, profit_margin_18m, is_active)
values
  ('Phones', 'phones', 100, 0.05, 0.18, 0.22, 0.25, true),
  ('Laptops', 'laptops', 150, 0.08, 0.22, 0.26, 0.30, true),
  ('Home Appliances', 'home-appliances', 200, 0.10, 0.28, 0.32, 0.35, true),
  ('Accessories', 'accessories', 50, 0.03, 0.25, 0.25, 0.25, true);
```

## 4. Products

```sql
insert into products (sku, name, description, category_id, base_price_usd, currency_code, status)
values
  ('P-1001', 'iPhone 14', 'Flagship smartphone', (select id from product_categories where slug = 'phones'), 999, 'USD', 'active'),
  ('P-1002', 'Samsung Galaxy S24', 'Mid-range smartphone', (select id from product_categories where slug = 'phones'), 799, 'USD', 'active'),
  ('P-2001', 'MacBook Air', 'Lightweight laptop', (select id from product_categories where slug = 'laptops'), 1299, 'USD', 'active'),
  ('P-3001', 'Washing Machine', 'Home appliance', (select id from product_categories where slug = 'home-appliances'), 599, 'USD', 'active'),
  ('P-4001', 'Wireless Earbuds', 'Accessory item', (select id from product_categories where slug = 'accessories'), 149, 'USD', 'active');
```

## 5. Credit Tiers

```sql
insert into settings (key, value, category, description)
values
  ('credit_tiers', '{"bronze":{"creditLimit":500,"downPaymentPercent":0.30,"guaranteeLevel":1,"riskScore":80},"silver":{"creditLimit":1000,"downPaymentPercent":0.30,"guaranteeLevel":2,"riskScore":60},"gold":{"creditLimit":2000,"downPaymentPercent":0.20,"guaranteeLevel":3,"riskScore":35},"platinum":{"creditLimit":5000,"downPaymentPercent":0.10,"guaranteeLevel":4,"riskScore":10}}'::jsonb, 'credit', 'Default credit-tier rules');
```

## 6. Default Settings

```sql
insert into settings (key, value, category, description)
values
  ('default_exchange_rates', '{"platform":1,"contract":1.01,"payment":1.02}'::jsonb, 'exchange', 'Default exchange rates'),
  ('default_guarantee', '{"baseGuaranteeUsd":100,"categoryBoostPercent":0.05}'::jsonb, 'guarantee', 'Default guarantee configuration');
```
