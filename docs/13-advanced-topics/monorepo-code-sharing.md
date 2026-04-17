---
title: Monorepo & Code Sharing
sidebar_label: Monorepo & Code Sharing
sidebar_position: 3
description: Monorepo setup with Turborepo and Nx for sharing code between React Native, web, and backend projects
---

# Monorepo & Code Sharing

<div className="module-info">
  <div className="module-info-item">
    <div className="label">Duration</div>
    <div className="value">3 Hours</div>
  </div>
  <div className="module-info-item">
    <div className="label">Level</div>
    <div className="value">Advanced</div>
  </div>
  <div className="module-info-item">
    <div className="label">Prerequisites</div>
    <div className="value">TypeScript, React Native Core</div>
  </div>
</div>

## Why Monorepo?

| Benefit | Description |
|---------|-------------|
| **Code sharing** | Share types, utils, validation between mobile, web, backend |
| **Atomic changes** | Single PR updates all affected packages |
| **Consistent tooling** | Shared ESLint, TypeScript, Prettier configs |
| **Faster CI** | Only build/test what changed |
| **Single source of truth** | One repo for the entire product |

## Project Structure

```
apps/
├── mobile/              # React Native app
│   ├── src/
│   ├── app.json
│   └── package.json
├── web/                 # Next.js or React web app
│   ├── src/
│   └── package.json
└── api/                 # Node.js backend
    ├── src/
    └── package.json

packages/
├── shared/              # Shared business logic
│   ├── src/
│   │   ├── types/       # Shared TypeScript types
│   │   ├── utils/       # Pure utility functions
│   │   ├── validation/  # Zod schemas
│   │   └── constants/   # Shared constants
│   └── package.json
├── ui/                  # Shared UI components (RN + Web)
│   ├── src/
│   └── package.json
├── api-client/          # Typed API client
│   ├── src/
│   └── package.json
└── config/              # Shared configs
    ├── eslint/
    ├── typescript/
    └── prettier/

turbo.json
package.json
```

## Turborepo Setup

### Root package.json

```json
{
  "name": "your-monorepo",
  "private": true,
  "workspaces": [
    "apps/*",
    "packages/*"
  ],
  "devDependencies": {
    "turbo": "^2.0.0"
  },
  "scripts": {
    "build": "turbo run build",
    "dev": "turbo run dev --parallel",
    "test": "turbo run test",
    "lint": "turbo run lint",
    "typecheck": "turbo run typecheck"
  }
}
```

### turbo.json

```json
{
  "$schema": "https://turbo.build/schema.json",
  "globalDependencies": ["**/.env.*local"],
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**", ".next/**", "build/**"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    },
    "test": {
      "dependsOn": ["^build"],
      "inputs": ["src/**", "tests/**"]
    },
    "lint": {},
    "typecheck": {
      "dependsOn": ["^build"]
    }
  }
}
```

## Shared Packages

### Shared Types

```typescript
// packages/shared/src/types/user.ts
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'user' | 'editor';
  createdAt: string;
  avatar?: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
}

// packages/shared/src/types/api.ts
export interface ApiResponse<T> {
  data: T;
  meta?: {
    page: number;
    total: number;
    pageSize: number;
  };
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, string[]>;
}
```

### Shared Validation

```typescript
// packages/shared/src/validation/user.ts
import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Minimum 8 characters'),
});

export const registerSchema = loginSchema.extend({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  confirmPassword: z.string(),
}).refine(d => d.password === d.confirmPassword, {
  message: 'Passwords must match',
  path: ['confirmPassword'],
});

// Used in mobile, web, AND backend
export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
```

### Typed API Client

```typescript
// packages/api-client/src/index.ts
import type { User, AuthTokens, ApiResponse } from '@your-org/shared';

export function createApiClient(baseUrl: string, getToken: () => string | null) {
  async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
    const token = getToken();
    const response = await fetch(`${baseUrl}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });

    if (!response.ok) {
      const error = await response.json();
      throw new ApiClientError(error.code, error.message, response.status);
    }

    return response.json();
  }

  return {
    auth: {
      login: (input: LoginInput) =>
        request<AuthTokens>('/auth/login', { method: 'POST', body: JSON.stringify(input) }),
      register: (input: RegisterInput) =>
        request<AuthTokens>('/auth/register', { method: 'POST', body: JSON.stringify(input) }),
    },
    users: {
      me: () => request<ApiResponse<User>>('/users/me'),
      update: (data: Partial<User>) =>
        request<ApiResponse<User>>('/users/me', { method: 'PATCH', body: JSON.stringify(data) }),
    },
  };
}
```

### Usage in Apps

```typescript
// apps/mobile/src/api.ts
import { createApiClient } from '@your-org/api-client';
import { TokenManager } from './auth/TokenManager';

export const api = createApiClient(
  'https://api.yourapp.com',
  () => TokenManager.getAccessToken() ?? null,
);

// apps/web/src/api.ts
import { createApiClient } from '@your-org/api-client';

export const api = createApiClient(
  process.env.NEXT_PUBLIC_API_URL!,
  () => localStorage.getItem('access_token'),
);
```

## Shared TypeScript Config

```json
// packages/config/typescript/base.json
{
  "compilerOptions": {
    "strict": true,
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "isolatedModules": true
  }
}

// packages/config/typescript/react-native.json
{
  "extends": "./base.json",
  "compilerOptions": {
    "lib": ["ES2022"],
    "jsx": "react-jsx",
    "types": ["react-native"]
  }
}
```

## Nx Alternative

```bash
npx create-nx-workspace@latest your-org --preset=react-native
```

```json
// nx.json
{
  "targetDefaults": {
    "build": {
      "dependsOn": ["^build"],
      "cache": true
    },
    "test": {
      "cache": true
    }
  },
  "affected": {
    "defaultBase": "main"
  }
}
```

### Nx Commands

```bash
# Build only affected projects
nx affected --target=build

# Visualize project graph
nx graph

# Generate a new library
nx g @nx/js:lib shared-utils --directory=packages/shared-utils

# Run mobile app
nx run mobile:start

# Run tests for changed packages only
nx affected --target=test --base=main
```

## Platform-Specific Code

```typescript
// packages/ui/src/Button/Button.tsx (shared interface)
export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  disabled?: boolean;
  loading?: boolean;
}

// packages/ui/src/Button/Button.native.tsx
import { Pressable, Text, ActivityIndicator } from 'react-native';
import type { ButtonProps } from './Button';

export function Button({ title, onPress, variant = 'primary', disabled, loading }: ButtonProps) {
  return (
    <Pressable onPress={onPress} disabled={disabled || loading} style={styles[variant]}>
      {loading ? <ActivityIndicator color="#FFF" /> : <Text>{title}</Text>}
    </Pressable>
  );
}

// packages/ui/src/Button/Button.web.tsx
import type { ButtonProps } from './Button';

export function Button({ title, onPress, variant = 'primary', disabled, loading }: ButtonProps) {
  return (
    <button onClick={onPress} disabled={disabled || loading} className={`btn btn-${variant}`}>
      {loading ? <span className="spinner" /> : title}
    </button>
  );
}
```

## Metro Configuration for Monorepos

```javascript
// apps/mobile/metro.config.js
const path = require('path');
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

const workspaceRoot = path.resolve(__dirname, '../..');

const config = {
  watchFolders: [workspaceRoot],
  resolver: {
    nodeModulesPaths: [
      path.resolve(__dirname, 'node_modules'),
      path.resolve(workspaceRoot, 'node_modules'),
    ],
    disableHierarchicalLookup: true,
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
```

## Next Steps

- [React Native Web](/docs/advanced-topics/react-native-web) — sharing UI across mobile and web
- [CI/CD Pipelines](/docs/publishing-deployment/cicd-pipelines) — CI for monorepos
