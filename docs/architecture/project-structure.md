---
sidebar_position: 2
title: Project Structure
description: Enterprise-grade project organization for React Native apps
---

# Project Structure

## Recommended Enterprise Structure

```
my-app/
├── src/
│   ├── app/                    # App-level configuration
│   │   ├── App.tsx             # Root component
│   │   ├── providers.tsx       # Context providers wrapper
│   │   └── navigation.tsx      # Root navigator
│   │
│   ├── features/               # Feature modules
│   │   ├── auth/
│   │   │   ├── components/
│   │   │   │   ├── LoginForm.tsx
│   │   │   │   ├── SocialLoginButtons.tsx
│   │   │   │   └── __tests__/
│   │   │   ├── hooks/
│   │   │   │   ├── useAuth.ts
│   │   │   │   └── useLogin.ts
│   │   │   ├── screens/
│   │   │   │   ├── LoginScreen.tsx
│   │   │   │   └── RegisterScreen.tsx
│   │   │   ├── services/
│   │   │   │   └── authApi.ts
│   │   │   ├── store/
│   │   │   │   └── authStore.ts
│   │   │   └── types.ts
│   │   │
│   │   ├── products/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── screens/
│   │   │   ├── services/
│   │   │   └── types.ts
│   │   │
│   │   └── cart/
│   │
│   ├── shared/                 # Shared across features
│   │   ├── components/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Card.tsx
│   │   │   └── index.ts       # Barrel export
│   │   ├── hooks/
│   │   │   ├── useDebounce.ts
│   │   │   └── useNetworkStatus.ts
│   │   ├── services/
│   │   │   ├── apiClient.ts
│   │   │   └── storage.ts
│   │   ├── types/
│   │   │   └── common.ts
│   │   └── utils/
│   │       ├── validation.ts
│   │       └── formatting.ts
│   │
│   ├── config/                 # App configuration
│   │   ├── env.ts
│   │   └── constants.ts
│   │
│   └── theme/                  # Design system
│       ├── colors.ts
│       ├── typography.ts
│       ├── spacing.ts
│       └── index.ts
│
├── assets/                     # Static assets
│   ├── images/
│   ├── fonts/
│   └── animations/
│
├── e2e/                        # E2E tests
├── __mocks__/                  # Jest mocks
├── .github/                    # CI/CD workflows
├── app.json                    # Expo config
├── tsconfig.json
├── babel.config.js
└── package.json
```

---

## Path Aliases

```json
// tsconfig.json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@features/*": ["src/features/*"],
      "@shared/*": ["src/shared/*"],
      "@config/*": ["src/config/*"],
      "@theme/*": ["src/theme/*"],
      "@assets/*": ["assets/*"]
    }
  }
}
```

```typescript
// Clean imports
import { Button, Card } from '@shared/components';
import { useAuth } from '@features/auth/hooks/useAuth';
import { colors } from '@theme';
```

---

## Barrel Exports

```typescript
// src/shared/components/index.ts
export { Button } from './Button';
export { Input } from './Input';
export { Card } from './Card';
export { Modal } from './Modal';

// Usage: import { Button, Card, Input } from '@shared/components';
```

---

## Environment Configuration

```typescript
// src/config/env.ts
import Constants from 'expo-constants';

const ENV = {
  development: {
    API_URL: 'http://localhost:3000',
    SENTRY_DSN: '',
  },
  staging: {
    API_URL: 'https://staging-api.myapp.com',
    SENTRY_DSN: 'https://staging@sentry.io/123',
  },
  production: {
    API_URL: 'https://api.myapp.com',
    SENTRY_DSN: 'https://prod@sentry.io/123',
  },
};

const getEnv = () => {
  const channel = Constants.expoConfig?.extra?.channel ?? 'development';
  return ENV[channel as keyof typeof ENV] ?? ENV.development;
};

export const env = getEnv();
```

---

## Key Takeaways

:::info Summary
- Feature-based structure groups related code together
- Path aliases (`@features/`, `@shared/`) eliminate long relative imports
- Barrel exports simplify imports from shared directories
- Environment configs handle dev/staging/production differences
- Keep the structure consistent — enforce with ESLint rules
:::

## Next Steps

→ Continue to [Clean Architecture](/docs/architecture/clean-architecture)
