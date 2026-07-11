# Murabaha Platform Architecture

---

## 1. Vision

Murabaha Platform is an integrated Islamic financing platform designed to manage electronic device sales through installment-based transactions. The system must be built as a modular, scalable, testable, maintainable, and production-ready application that supports business growth without compromising architectural clarity.

The platform should prioritize:

- Modular design
- Scalable architecture
- Testable components
- Maintainable codebase
- Production readiness

---

## 2. Architecture Style

The project follows a DDD Lite approach with clear separation between major architectural layers:

- Core
- Shared
- Business Domains
- Features
- Infrastructure
- Presentation

This structure ensures that business rules remain isolated, reusable, and easy to evolve over time.

---

## 3. Project Structure

The repository should follow this high-level structure:

```text
src/
  core/
  shared/
  engines/
  features/
  assets/
  docs/
  app/
```

Additional project-level folders may include:

- docs/
- assets/
- scripts/

---

## 4. Folder Responsibilities

### Core
The Core layer contains foundational infrastructure such as configuration, storage abstractions, services, utilities, and API contracts. It should not contain business-specific rules.

### Shared
The Shared layer contains reusable definitions that are consumed by multiple parts of the application, such as constants, shared types, and common UI primitives.

### Features
Feature folders contain implementation units for user-facing capabilities such as authentication, catalog, calculator, requests, profile, and admin areas. Features should remain focused and should not contain duplicate business logic.

### Engines
The Engines layer contains isolated business domains such as Pricing, Credit, Exchange, Guarantee, Contract, and Validation. Each domain must remain independent and focused on its own rules.

### Assets
Assets contain static resources such as images and icons used by the application.

### Docs
Docs contain project documentation and architecture references.

### App
The App layer contains the application entry points and routing structure.

---

## 5. Coding Standards

The project must follow these standards:

- Strict TypeScript
- No any
- Small files
- Single Responsibility Principle
- Dependency Injection Ready
- Named Exports
- Readonly whenever possible
- JSDoc on public interfaces
- Barrel exports
- No duplicated models
- No duplicated business logic

Code should remain explicit, readable, and easy to extend.

---

## 6. Naming Conventions

### Interfaces
Interfaces should use descriptive names and begin with I where appropriate, for example: IExampleDomain.

### Types
Types should use clear domain-oriented names such as Product, Customer, or Request.

### Enums
Enums should use PascalCase names and descriptive values.

### Files
Files should use lowercase names when possible and reflect the responsibility of the module, such as product.ts or storage.ts.

### Folders
Folders should use lowercase names that reflect the architectural purpose, such as core, features, engines, or shared.

### React Components
React components should use PascalCase names and be focused on presentation only.

### Hooks
Hooks should use the use prefix, such as useCustomerData.

### Constants
Constants should use uppercase names and descriptive values.

### Variables
Variables should use camelCase and meaningful names.

### Functions
Functions should use camelCase and should be short, focused, and predictable.

---

## 7. Import Rules

The following import rules must be followed:

- Features must not import each other directly.
- Features should communicate through domains or shared abstractions.
- Shared modules may be imported anywhere.
- Core modules may be imported anywhere.
- No circular dependencies are allowed.
- Imports should remain explicit and avoid unnecessary coupling.

---

## 8. Domain Rules

The following business domains are considered independent and must remain isolated:

- Pricing
- Credit
- Exchange
- Guarantee
- Contract
- Validation

Each domain must own its own types, constants, and interfaces. Their logic must not be merged into other domains.

---

## 9. Feature Rules

Each feature may contain only the following folders when needed:

- components
- hooks
- services
- repository
- utils
- types

Business logic must not be placed directly inside feature folders unless it is clearly part of a dedicated service or domain abstraction.

---

## 10. UI Rules

UI should remain stateless whenever possible. Business logic must not be embedded inside components. Components should focus on rendering and user interaction only.

---

## 11. Storage Rules

All persistence operations must go through the Core Storage Layer. Direct use of storage APIs from feature modules is not allowed.

---

## 12. API Rules

All external communications must go through the API Layer. Direct calls to external services such as Supabase from features are not allowed.

---

## 13. Testing Strategy

Testing should follow a layered approach:

1. Business Domains first
2. Features second
3. UI last

This order ensures that the core rules are verified before the surrounding application layers.

---

## 14. Security Rules

The following security principles must be observed:

- No secrets inside the repository
- Environment variables only
- RLS in Supabase when applicable
- Validation before persistence
- Input sanitization

---

## 15. Future Roadmap

The project roadmap should follow these phases:

- Foundation
- Business Domains
- Infrastructure
- Authentication
- Catalog
- Calculator
- Contracts
- Employee
- Admin
- Production

---

## 16. Golden Rules

The following rules are mandatory:

- Never duplicate business logic.
- Never bypass the domain layer.
- Never bypass the storage layer.
- Never bypass the API layer.
- Never mix UI with business rules.
- Always write maintainable code.
- Always keep the architecture clean.
