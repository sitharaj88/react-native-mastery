---
sidebar_position: 3
title: Persistence
description: MMKV, AsyncStorage, and state machine patterns with XState
---

# State Persistence

<div className="module-info">
  <div className="module-info-item">
    <div className="label">Module</div>
    <div className="value">5 of 13</div>
  </div>
  <div className="module-info-item">
    <div className="label">Duration</div>
    <div className="value">1 Week</div>
  </div>
  <div className="module-info-item">
    <div className="label">Difficulty</div>
    <div className="value">Intermediate</div>
  </div>
</div>

## MMKV — High-Performance Storage

MMKV is **30x faster** than AsyncStorage. Use it as the default for local persistence:

```typescript
import { MMKV } from 'react-native-mmkv';

const storage = new MMKV();

// Simple key-value operations
storage.set('user.name', 'Alice');
storage.set('user.age', 30);
storage.set('user.premium', true);
storage.set('user.data', JSON.stringify({ id: 1, role: 'admin' }));

const name = storage.getString('user.name');      // 'Alice'
const age = storage.getNumber('user.age');         // 30
const isPremium = storage.getBoolean('user.premium'); // true
const data = JSON.parse(storage.getString('user.data') ?? '{}');

// Delete
storage.delete('user.name');
storage.clearAll();

// Check existence
storage.contains('user.name'); // true/false

// Custom React hook
function useMMKVString(key: string) {
  const [value, setValue] = useState(() => storage.getString(key));

  const set = useCallback((newValue: string) => {
    storage.set(key, newValue);
    setValue(newValue);
  }, [key]);

  return [value, set] as const;
}
```

### MMKV with Zustand

```typescript
import { StateStorage } from 'zustand/middleware';
import { MMKV } from 'react-native-mmkv';

const storage = new MMKV();

const mmkvStorage: StateStorage = {
  getItem: (name) => storage.getString(name) ?? null,
  setItem: (name, value) => storage.set(name, value),
  removeItem: (name) => storage.delete(name),
};

const useStore = create(
  persist(
    (set) => ({ /* state */ }),
    { name: 'app-store', storage: createJSONStorage(() => mmkvStorage) }
  )
);
```

---

## AsyncStorage

Legacy but still widely used:

```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';

// Always async
await AsyncStorage.setItem('token', 'abc123');
const token = await AsyncStorage.getItem('token');
await AsyncStorage.removeItem('token');
await AsyncStorage.clear();

// Multi operations
await AsyncStorage.multiSet([
  ['theme', 'dark'],
  ['language', 'en'],
]);

const values = await AsyncStorage.multiGet(['theme', 'language']);
```

| Feature | MMKV | AsyncStorage |
|---------|------|-------------|
| **Speed** | Synchronous, 30x faster | Asynchronous |
| **API** | Sync | Async (Promise) |
| **Encryption** | Built-in | No |
| **Size Limit** | No practical limit | ~6MB on Android |
| **Recommendation** | ✅ Use this | Legacy projects |

---

## XState — State Machines

For complex workflows like authentication, checkout, and onboarding:

```typescript
import { createMachine, assign } from 'xstate';
import { useMachine } from '@xstate/react';

const authMachine = createMachine({
  id: 'auth',
  initial: 'idle',
  context: { user: null, error: null },
  states: {
    idle: {
      on: { LOGIN: 'authenticating' },
    },
    authenticating: {
      invoke: {
        src: 'loginService',
        onDone: { target: 'authenticated', actions: 'setUser' },
        onError: { target: 'error', actions: 'setError' },
      },
    },
    authenticated: {
      on: { LOGOUT: 'idle' },
    },
    error: {
      on: { RETRY: 'authenticating', RESET: 'idle' },
    },
  },
});

// Usage
const LoginScreen = () => {
  const [state, send] = useMachine(authMachine);

  if (state.matches('authenticating')) return <ActivityIndicator />;
  if (state.matches('error')) return <ErrorView error={state.context.error} />;
  if (state.matches('authenticated')) return <Redirect to="/home" />;

  return <LoginForm onSubmit={(creds) => send({ type: 'LOGIN', ...creds })} />;
};
```

---

## Key Takeaways

:::info Summary
- **MMKV** is the recommended storage for React Native (sync, fast, encrypted)
- **AsyncStorage** for legacy projects or simple needs
- **XState** for complex workflows with clear state transitions
- Always persist auth tokens and user preferences
- Use Zustand + MMKV for a lightweight, performant state + persistence combo
:::

## Next Steps

→ Continue to [Module 6: Networking & API](/docs/06-networking-api/rest-graphql)
