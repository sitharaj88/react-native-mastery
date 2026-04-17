---
sidebar_position: 2
title: Modern State Libraries
description: Zustand, Jotai, Recoil, and TanStack Query for server state
---

# Modern State Libraries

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

## Zustand

Minimal, fast, and scalable state management with zero boilerplate:

```typescript
import { create } from 'zustand';

interface AuthStore {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
}

const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  token: null,
  isAuthenticated: false,

  login: async (email, password) => {
    const { user, token } = await authApi.login(email, password);
    set({ user, token, isAuthenticated: true });
  },

  logout: () => {
    set({ user: null, token: null, isAuthenticated: false });
  },

  updateProfile: (updates) => {
    const currentUser = get().user;
    if (currentUser) {
      set({ user: { ...currentUser, ...updates } });
    }
  },
}));

// Usage — only re-renders when selected state changes
const UserProfile = () => {
  const user = useAuthStore(state => state.user);
  const logout = useAuthStore(state => state.logout);

  return (
    <View>
      <Text>{user?.name}</Text>
      <Button title="Logout" onPress={logout} />
    </View>
  );
};

// Zustand with middleware (persist, devtools)
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

const useSettingsStore = create(
  persist<SettingsStore>(
    (set) => ({
      theme: 'system',
      language: 'en',
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'settings-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
```

---

## Jotai — Atomic State

```typescript
import { atom, useAtom, useAtomValue, useSetAtom } from 'jotai';

// Primitive atoms
const countAtom = atom(0);
const nameAtom = atom('');
const isDarkModeAtom = atom(false);

// Derived atom (computed)
const doubleCountAtom = atom((get) => get(countAtom) * 2);

// Async atom
const userAtom = atom(async () => {
  const response = await fetch('/api/user');
  return response.json();
});

// Read-write derived atom
const uppercaseNameAtom = atom(
  (get) => get(nameAtom).toUpperCase(),
  (get, set, newName: string) => set(nameAtom, newName)
);

// Usage
const Counter = () => {
  const [count, setCount] = useAtom(countAtom);
  const doubleCount = useAtomValue(doubleCountAtom);

  return (
    <View>
      <Text>Count: {count} (Double: {doubleCount})</Text>
      <Button title="+" onPress={() => setCount(c => c + 1)} />
    </View>
  );
};
```

---

## TanStack Query (React Query)

The gold standard for server state management:

```typescript
import { QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000,   // 10 minutes
      retry: 3,
      refetchOnWindowFocus: false, // Disabled for mobile
    },
  },
});

// Fetch hook
const useProducts = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const response = await fetch('/api/products');
      if (!response.ok) throw new Error('Failed to fetch');
      return response.json() as Promise<Product[]>;
    },
  });
};

// Mutation hook
const useCreateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (product: CreateProductInput) => {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product),
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
    // Optimistic update
    onMutate: async (newProduct) => {
      await queryClient.cancelQueries({ queryKey: ['products'] });
      const previousProducts = queryClient.getQueryData(['products']);
      queryClient.setQueryData(['products'], (old: Product[]) => [
        ...old,
        { ...newProduct, id: 'temp-id' },
      ]);
      return { previousProducts };
    },
    onError: (err, newProduct, context) => {
      queryClient.setQueryData(['products'], context?.previousProducts);
    },
  });
};

// Usage
const ProductList = () => {
  const { data, isLoading, error, refetch } = useProducts();
  const createProduct = useCreateProduct();

  return (
    <FlatList
      data={data}
      renderItem={({ item }) => <ProductCard product={item} />}
      refreshing={isLoading}
      onRefresh={refetch}
    />
  );
};
```

---

## Comparison Matrix

| Feature | Redux Toolkit | Zustand | Jotai | TanStack Query |
|---------|--------------|---------|-------|----------------|
| **Bundle Size** | ~11kB | ~1kB | ~2kB | ~12kB |
| **Boilerplate** | Medium | Minimal | Minimal | Low |
| **DevTools** | Excellent | Good | Good | Excellent |
| **Server State** | RTK Query | Manual | Manual | Built-in |
| **Learning Curve** | Steep | Easy | Easy | Medium |
| **Best For** | Enterprise apps | Most apps | Atomic state | API data |

---

## Key Takeaways

:::info Summary
- **Zustand** is the simplest option for most React Native apps
- **TanStack Query** is essential for any app fetching server data
- **Redux Toolkit** for large enterprise apps with complex state interactions
- **Jotai** for fine-grained, atomic state management
- Combine solutions: Zustand for client state + TanStack Query for server state
:::

## Next Steps

→ Continue to [Persistence](/docs/05-state-management/persistence)
