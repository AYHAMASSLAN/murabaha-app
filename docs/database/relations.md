# Database Relations

## One-to-many relationships

- One customer can have many requests.
- One customer can have many contracts.
- One customer can have many notifications.
- One product can appear in many requests.
- One product can appear in many contracts.
- One product category can contain many products.
- One request can generate one contract.
- One contract can have many payments.

## Many-to-one relationships

- Requests belong to one customer and one product.
- Contracts belong to one request, one customer, and one product.
- Payments belong to one contract.
- Products belong to one product category.
- Notifications belong to one recipient record via the polymorphic recipient fields.

## Foreign keys

- requests.customer_id -> customers.id
- requests.product_id -> products.id
- contracts.request_id -> requests.id
- contracts.customer_id -> customers.id
- contracts.product_id -> products.id
- payments.contract_id -> contracts.id
- products.category_id -> product_categories.id

## Cascade rules

- products.category_id: RESTRICT on delete to avoid orphaning products.
- requests.customer_id: RESTRICT on delete to avoid orphaning requests.
- requests.product_id: RESTRICT on delete to avoid orphaning requests.
- contracts.request_id: RESTRICT on delete to avoid breaking the contract record.
- contracts.customer_id: RESTRICT on delete to avoid orphaning contracts.
- contracts.product_id: RESTRICT on delete to avoid orphaning contracts.
- payments.contract_id: CASCADE on delete so payment history is removed with the contract.
- notifications: no hard foreign key; use recipient_type/recipient_id for flexibility.
