# Database Schema

The schema below is designed for the Murabaha MVP and aligns with the existing business domain concepts.

## admins

| Column | Type | Nullable | Default | Description |
| --- | --- | --- | --- | --- |
| id | uuid | No | gen_random_uuid() | Primary key. |
| auth_user_id | uuid | Yes | null | Optional reference to the authentication user. |
| name | text | No | - | Admin display name. |
| phone | text | No | - | Admin phone number. |
| is_active | boolean | No | true | Active status. |
| created_at | timestamptz | No | now() | Row creation timestamp. |
| updated_at | timestamptz | No | now() | Last update timestamp. |

## employees

| Column | Type | Nullable | Default | Description |
| --- | --- | --- | --- | --- |
| id | uuid | No | gen_random_uuid() | Primary key. |
| auth_user_id | uuid | Yes | null | Optional reference to the authentication user. |
| full_name | text | No | - | Employee full name. |
| phone | text | No | - | Employee phone number. |
| role | text | No | 'agent' | Employee role. |
| is_active | boolean | No | true | Active status. |
| created_at | timestamptz | No | now() | Row creation timestamp. |
| updated_at | timestamptz | No | now() | Last update timestamp. |

## customers

| Column | Type | Nullable | Default | Description |
| --- | --- | --- | --- | --- |
| id | uuid | No | gen_random_uuid() | Primary key. |
| auth_user_id | uuid | Yes | null | Optional reference to the authentication user. |
| full_name | text | No | - | Customer full name. |
| phone | text | No | - | Customer phone number. |
| email | text | Yes | null | Optional email. |
| credit_tier | text | No | 'bronze' | Current credit tier. |
| credit_limit | numeric(12,2) | No | 0 | Approved credit limit. |
| guarantee_level | integer | No | 1 | Assigned guarantee level. |
| created_at | timestamptz | No | now() | Row creation timestamp. |
| updated_at | timestamptz | No | now() | Last update timestamp. |

## products

| Column | Type | Nullable | Default | Description |
| --- | --- | --- | --- | --- |
| id | uuid | No | gen_random_uuid() | Primary key. |
| sku | text | No | - | Product SKU. |
| name | text | No | - | Product name. |
| description | text | Yes | null | Product description. |
| category_id | uuid | No | - | Reference to the product category. |
| base_price_usd | numeric(12,2) | No | 0 | Base price in USD. |
| currency_code | text | No | 'USD' | Currency code. |
| status | text | No | 'draft' | Product availability status. |
| created_at | timestamptz | No | now() | Row creation timestamp. |
| updated_at | timestamptz | No | now() | Last update timestamp. |

## product_categories

| Column | Type | Nullable | Default | Description |
| --- | --- | --- | --- | --- |
| id | uuid | No | gen_random_uuid() | Primary key. |
| name | text | No | - | Category name. |
| slug | text | No | - | Category slug. |
| base_guarantee_usd | numeric(12,2) | No | 0 | Base guarantee amount. |
| category_boost_percent | numeric(5,4) | No | 0 | Additional guarantee percentage. |
| profit_margin_6m | numeric(5,4) | No | 0 | Profit margin for 6-month terms. |
| profit_margin_12m | numeric(5,4) | No | 0 | Profit margin for 12-month terms. |
| profit_margin_18m | numeric(5,4) | No | 0 | Profit margin for 18-month terms. |
| is_active | boolean | No | true | Category availability. |
| created_at | timestamptz | No | now() | Row creation timestamp. |
| updated_at | timestamptz | No | now() | Last update timestamp. |

## requests

| Column | Type | Nullable | Default | Description |
| --- | --- | --- | --- | --- |
| id | uuid | No | gen_random_uuid() | Primary key. |
| customer_id | uuid | No | - | Customer who created the request. |
| product_id | uuid | No | - | Requested product. |
| duration_months | integer | No | 6 | Requested installment duration. |
| down_payment_percent | numeric(5,4) | No | 0 | Requested down payment percentage. |
| requested_amount_usd | numeric(12,2) | No | 0 | Requested financing amount. |
| status | text | No | 'pending' | Request lifecycle status. |
| created_at | timestamptz | No | now() | Row creation timestamp. |
| updated_at | timestamptz | No | now() | Last update timestamp. |

## contracts

| Column | Type | Nullable | Default | Description |
| --- | --- | --- | --- | --- |
| id | uuid | No | gen_random_uuid() | Primary key. |
| request_id | uuid | No | - | Associated request. |
| customer_id | uuid | No | - | Customer on the contract. |
| product_id | uuid | No | - | Product on the contract. |
| contract_price_usd | numeric(12,2) | No | 0 | Total contract price in USD. |
| profit_usd | numeric(12,2) | No | 0 | Profit amount in USD. |
| remaining_usd | numeric(12,2) | No | 0 | Remaining amount after down payment. |
| monthly_installment_usd | numeric(12,2) | No | 0 | Monthly installment amount. |
| down_payment_usd | numeric(12,2) | No | 0 | Down payment amount. |
| credit_tier | text | No | 'bronze' | Credit tier used in the contract. |
| guarantee_level | integer | No | 1 | Applied guarantee level. |
| exchange_rate | numeric(10,6) | No | 1 | Exchange rate stored in the contract. |
| status | text | No | 'draft' | Contract lifecycle status. |
| signed_at | timestamptz | Yes | null | Signature timestamp. |
| created_at | timestamptz | No | now() | Row creation timestamp. |

## payments

| Column | Type | Nullable | Default | Description |
| --- | --- | --- | --- | --- |
| id | uuid | No | gen_random_uuid() | Primary key. |
| contract_id | uuid | No | - | Related contract. |
| amount_usd | numeric(12,2) | No | 0 | Payment amount in USD. |
| exchange_rate | numeric(10,6) | No | 1 | Exchange rate used for this payment. |
| amount_syp | numeric(12,2) | No | 0 | Payment amount in SYP. |
| payment_method | text | Yes | null | Payment method. |
| status | text | No | 'pending' | Payment state. |
| paid_at | timestamptz | Yes | null | Payment timestamp. |
| created_at | timestamptz | No | now() | Row creation timestamp. |

## exchange_rates

| Column | Type | Nullable | Default | Description |
| --- | --- | --- | --- | --- |
| id | uuid | No | gen_random_uuid() | Primary key. |
| rate_date | date | No | current_date | Rate date. |
| platform_rate | numeric(10,6) | No | 1 | Platform exchange rate. |
| contract_rate | numeric(10,6) | No | 1 | Contract exchange rate. |
| payment_rate | numeric(10,6) | No | 1 | Payment exchange rate. |
| source | text | No | 'manual' | Source of the exchange-rate snapshot. |
| created_at | timestamptz | No | now() | Row creation timestamp. |

## notifications

| Column | Type | Nullable | Default | Description |
| --- | --- | --- | --- | --- |
| id | uuid | No | gen_random_uuid() | Primary key. |
| recipient_type | text | No | 'customer' | Notification target role. |
| recipient_id | uuid | No | - | ID of the recipient record. |
| title | text | No | - | Notification title. |
| body | text | No | - | Notification body. |
| is_read | boolean | No | false | Read/unread indicator. |
| created_at | timestamptz | No | now() | Row creation timestamp. |

## settings

| Column | Type | Nullable | Default | Description |
| --- | --- | --- | --- | --- |
| id | uuid | No | gen_random_uuid() | Primary key. |
| key | text | No | - | Setting key. |
| value | jsonb | No | '{}' | JSON payload for the setting. |
| category | text | No | 'general' | Grouping category. |
| description | text | Yes | null | Human-readable description. |
| created_at | timestamptz | No | now() | Row creation timestamp. |
| updated_at | timestamptz | No | now() | Last update timestamp. |
