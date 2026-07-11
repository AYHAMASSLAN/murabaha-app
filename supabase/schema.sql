-- MVP database schema for Murabaha Platform

create extension if not exists "uuid-ossp";

create table if not exists profiles (
    id uuid primary key default uuid_generate_v4(),
    email text not null unique,
    phone text not null unique,
    full_name text not null,
    role text not null default 'customer',
    is_active boolean not null default true,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table if not exists employees (
    id uuid primary key default uuid_generate_v4(),
    profile_id uuid not null unique references profiles(id) on delete restrict,
    employee_code text not null unique,
    position text not null default 'agent',
    is_active boolean not null default true,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table if not exists product_categories (
    id uuid primary key default uuid_generate_v4(),
    name text not null,
    slug text not null unique,
    base_guarantee_usd numeric(12,2) not null default 0,
    category_boost_percent numeric(5,4) not null default 0,
    profit_margin_6m numeric(5,4) not null default 0,
    profit_margin_12m numeric(5,4) not null default 0,
    profit_margin_18m numeric(5,4) not null default 0,
    is_active boolean not null default true,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table if not exists products (
    id uuid primary key default uuid_generate_v4(),
    sku text not null unique,
    name text not null,
    description text,
    category_id uuid not null references product_categories(id) on delete restrict,
    base_price_usd numeric(12,2) not null default 0,
    currency_code text not null default 'USD',
    status text not null default 'draft',
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table if not exists requests (
    id uuid primary key default uuid_generate_v4(),
    customer_id uuid not null references profiles(id) on delete restrict,
    product_id uuid not null references products(id) on delete restrict,
    duration_months integer not null default 6,
    down_payment_percent numeric(5,4) not null default 0,
    requested_amount_usd numeric(12,2) not null default 0,
    status text not null default 'pending',
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table if not exists contracts (
    id uuid primary key default uuid_generate_v4(),
    request_id uuid not null unique references requests(id) on delete restrict,
    customer_id uuid not null references profiles(id) on delete restrict,
    product_id uuid not null references products(id) on delete restrict,
    contract_price_usd numeric(12,2) not null default 0,
    profit_usd numeric(12,2) not null default 0,
    remaining_usd numeric(12,2) not null default 0,
    monthly_installment_usd numeric(12,2) not null default 0,
    down_payment_usd numeric(12,2) not null default 0,
    credit_tier text not null default 'bronze',
    guarantee_level integer not null default 1,
    exchange_rate numeric(10,6) not null default 1,
    status text not null default 'draft',
    signed_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table if not exists payments (
    id uuid primary key default uuid_generate_v4(),
    contract_id uuid not null references contracts(id) on delete cascade,
    amount_usd numeric(12,2) not null default 0,
    exchange_rate numeric(10,6) not null default 1,
    amount_syp numeric(12,2) not null default 0,
    payment_method text,
    status text not null default 'pending',
    paid_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table if not exists exchange_rates (
    id uuid primary key default uuid_generate_v4(),
    rate_date date not null default current_date,
    platform_rate numeric(10,6) not null default 1,
    contract_rate numeric(10,6) not null default 1,
    payment_rate numeric(10,6) not null default 1,
    source text not null default 'manual',
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table if not exists notifications (
    id uuid primary key default uuid_generate_v4(),
    recipient_id uuid not null references profiles(id) on delete cascade,
    title text not null,
    body text not null,
    is_read boolean not null default false,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table if not exists settings (
    id uuid primary key default uuid_generate_v4(),
    key text not null unique,
    value jsonb not null default '{}'::jsonb,
    category text not null default 'general',
    description text,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);
