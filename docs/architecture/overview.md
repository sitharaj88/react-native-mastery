---
sidebar_position: 1
title: Architecture Overview
description: Software architecture principles for React Native enterprise applications
---

# Architecture Overview

<div className="module-info">
  <div className="module-info-item">
    <div className="label">Section</div>
    <div className="value">Architecture</div>
  </div>
  <div className="module-info-item">
    <div className="label">Difficulty</div>
    <div className="value">Advanced</div>
  </div>
</div>

## Why Architecture Matters

In enterprise React Native apps, architecture determines:

- **Scalability** — Can the codebase grow from 10 to 100+ screens?
- **Testability** — Can you test business logic independently of UI?
- **Maintainability** — Can new developers onboard quickly?
- **Team Collaboration** — Can multiple teams work in parallel?

---

## Architecture Principles

### SOLID in React Native

| Principle | React Native Application |
|-----------|------------------------|
| **S** — Single Responsibility | Each component/hook does one thing |
| **O** — Open/Closed | Extend via composition, not modification |
| **L** — Liskov Substitution | Interchangeable implementations (e.g., storage backends) |
| **I** — Interface Segregation | Small, focused interfaces (TypeScript) |
| **D** — Dependency Inversion | Depend on abstractions, not concrete implementations |

### Separation of Concerns

```
UI Layer (Components)
  ↓ uses
Presentation Layer (Hooks, ViewModels)
  ↓ calls
Domain Layer (Business Logic, Use Cases)
  ↓ depends on
Data Layer (Repositories, API, Storage)
```

---

## Architecture Patterns

### Feature-Based Architecture (Recommended)

```
src/
├── features/
│   ├── auth/
│   │   ├── components/        # Auth-specific UI
│   │   ├── hooks/             # useAuth, useLogin
│   │   ├── screens/           # LoginScreen, RegisterScreen
│   │   ├── services/          # authApi, tokenService
│   │   ├── store/             # authSlice / authStore
│   │   ├── types/             # Auth types
│   │   └── utils/             # Auth helpers
│   ├── products/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── screens/
│   │   ├── services/
│   │   └── store/
│   └── checkout/
├── shared/
│   ├── components/            # Button, Input, Card
│   ├── hooks/                 # useDebounce, useKeyboard
│   ├── services/              # apiClient, storage
│   ├── types/                 # Global types
│   └── utils/                 # formatDate, validation
├── navigation/                # App navigator
├── store/                     # Root store configuration
└── App.tsx
```

### Layer-Based Architecture

```
src/
├── components/          # All UI components
├── screens/             # All screens
├── hooks/               # All custom hooks
├── services/            # All API services
├── store/               # All state management
├── types/               # All TypeScript types
└── utils/               # All utilities
```

:::tip Recommendation
**Feature-based** scales better for enterprise apps. Each feature is self-contained and can be developed/tested independently by different teams.
:::

---

## Dependency Rule

```
  Components → Hooks → Services → API
       ↓          ↓         ↓
     Types ←←←←←←←←←←←←←←←┘

  Inner layers NEVER depend on outer layers
  Outer layers depend on inner layer abstractions
```

---

## Key Takeaways

:::info Summary
- Feature-based architecture scales best for enterprise apps
- Follow SOLID principles adapted for React/React Native
- Separate UI, business logic, and data access layers
- Inner layers should never depend on outer layers
- Shared code goes in a `shared/` directory
:::

## Next Steps

→ Continue to [Project Structure](/docs/architecture/project-structure)
