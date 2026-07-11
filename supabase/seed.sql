insert into product_categories (name, slug, base_guarantee_usd, category_boost_percent, profit_margin_6m, profit_margin_12m, profit_margin_18m, is_active)
values
    ('Phones', 'phones', 100.00, 0.0500, 0.1800, 0.2200, 0.2500, true),
    ('Laptops', 'laptops', 150.00, 0.0800, 0.2200, 0.2600, 0.3000, true),
    ('Home Appliances', 'home-appliances', 200.00, 0.1000, 0.2800, 0.3200, 0.3500, true),
    ('Accessories', 'accessories', 50.00, 0.0300, 0.2500, 0.2500, 0.2500, true)
on conflict (slug) do nothing;

insert into settings (key, value, category, description)
values
    ('company_name', '"Murabaha Platform"'::jsonb, 'general', 'Company display name'),
    ('currency', '"USD"'::jsonb, 'general', 'Default currency code'),
    ('default_exchange_rate', '{"platform":1,"contract":1.01,"payment":1.02}'::jsonb, 'exchange', 'Default exchange rates'),
    ('default_profit_matrix', '{"phones":{"6":0.18,"12":0.22,"18":0.25},"laptops":{"6":0.22,"12":0.26,"18":0.3},"home_appliances":{"6":0.28,"12":0.32,"18":0.35},"accessories":{"6":0.25,"12":0.25,"18":0.25}}'::jsonb, 'pricing', 'Default profit matrix')
on conflict (key) do nothing;

insert into settings (key, value, category, description)
values
    ('credit_tiers', '{"bronze":{"creditLimit":500,"downPaymentPercent":0.30,"guaranteeLevel":1,"riskScore":80},"silver":{"creditLimit":1000,"downPaymentPercent":0.30,"guaranteeLevel":2,"riskScore":60},"gold":{"creditLimit":2000,"downPaymentPercent":0.20,"guaranteeLevel":3,"riskScore":35},"platinum":{"creditLimit":5000,"downPaymentPercent":0.10,"guaranteeLevel":4,"riskScore":10}}'::jsonb, 'credit', 'Default credit-tier rules')
on conflict (key) do nothing;
