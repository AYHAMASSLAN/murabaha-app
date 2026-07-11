# Row Level Security

The policies below assume each user is linked to the relevant row through an auth user reference such as auth_user_id.

## Customer

- Can read their own profile from customers.
- Can read their own requests, contracts, payments, and notifications.
- Can insert new requests for themselves.
- Can update only their own profile and their own request status when allowed by workflow.
- Cannot read or modify admin, employee, or settings data.

## Employee

- Can read customers, products, product categories, requests, contracts, payments, and notifications.
- Can update request and contract status, and create/modify notifications.
- Can read exchange rates and settings for operations.
- Cannot modify admin records or delete core master data without admin approval.

## Admin

- Can read and modify all operational tables including admins, employees, customers, products, product categories, requests, contracts, payments, exchange rates, notifications, and settings.
- Can manage default pricing and credit-tier configuration via settings.
- Can manage employee and admin access where required.
