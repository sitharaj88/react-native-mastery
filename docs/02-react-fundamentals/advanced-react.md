---
sidebar_position: 2
title: Advanced React
description: useRef, useMemo, useCallback, Context API, custom hooks, and composition
---

# Advanced React

<div className="module-info">
  <div className="module-info-item">
    <div className="label">Module</div>
    <div className="value">2 of 13</div>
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

## useRef

```tsx
import { useRef } from 'react';
import { TextInput, ScrollView, Animated } from 'react-native';

const FormScreen = () => {
  // DOM/Native refs
  const emailRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);
  const scrollRef = useRef<ScrollView>(null);

  // Mutable value that persists across renders (no re-render on change)
  const renderCount = useRef(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const previousValueRef = useRef<string>('');

  const focusPassword = () => {
    passwordRef.current?.focus();
  };

  const scrollToTop = () => {
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  };

  // Track previous value
  useEffect(() => {
    previousValueRef.current = searchQuery;
  }, [searchQuery]);

  return (
    <ScrollView ref={scrollRef}>
      <TextInput ref={emailRef} onSubmitEditing={focusPassword} returnKeyType="next" />
      <TextInput ref={passwordRef} secureTextEntry />
    </ScrollView>
  );
};
```

---

## useMemo & useCallback

### useMemo — Memoize Computed Values

```tsx
const ProductList = ({ products, searchQuery, sortBy }: ProductListProps) => {
  // Expensive computation cached until dependencies change
  const filteredProducts = useMemo(() => {
    return products
      .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
      .sort((a, b) => {
        if (sortBy === 'price') return a.price - b.price;
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        return 0;
      });
  }, [products, searchQuery, sortBy]);

  return (
    <FlatList
      data={filteredProducts}
      renderItem={({ item }) => <ProductCard product={item} />}
      keyExtractor={item => item.id}
    />
  );
};
```

### useCallback — Memoize Functions

```tsx
const ParentComponent = () => {
  const [items, setItems] = useState<Item[]>([]);

  // Without useCallback, a new function is created every render
  // causing child components to re-render unnecessarily
  const handleDelete = useCallback((id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  }, []);

  const handleUpdate = useCallback((id: string, updates: Partial<Item>) => {
    setItems(prev =>
      prev.map(item => (item.id === id ? { ...item, ...updates } : item))
    );
  }, []);

  return (
    <FlatList
      data={items}
      renderItem={({ item }) => (
        <ItemRow
          item={item}
          onDelete={handleDelete}
          onUpdate={handleUpdate}
        />
      )}
    />
  );
};

// Child uses React.memo to skip re-renders when props haven't changed
const ItemRow = React.memo(({ item, onDelete, onUpdate }: ItemRowProps) => {
  return (
    <View>
      <Text>{item.name}</Text>
      <Button title="Delete" onPress={() => onDelete(item.id)} />
    </View>
  );
});
```

---

## Context API

```tsx
// 1. Create context with type
interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// 2. Create provider
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check stored auth on mount
    checkStoredAuth().then(setUser).finally(() => setLoading(false));
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    setLoading(true);
    const userData = await authService.login(email, password);
    setUser(userData);
    setLoading(false);
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      login,
      logout,
      loading,
    }),
    [user, login, logout, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// 3. Create custom hook (type-safe access)
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// 4. Usage
const ProfileScreen = () => {
  const { user, logout } = useAuth();

  return (
    <View>
      <Text>{user?.name}</Text>
      <Button title="Logout" onPress={logout} />
    </View>
  );
};
```

---

## Custom Hooks

```tsx
// useForm — reusable form management
function useForm<T extends Record<string, unknown>>(initialValues: T) {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});

  const setValue = useCallback(<K extends keyof T>(field: K, value: T[K]) => {
    setValues(prev => ({ ...prev, [field]: value }));
  }, []);

  const setError = useCallback(<K extends keyof T>(field: K, error: string) => {
    setErrors(prev => ({ ...prev, [field]: error }));
  }, []);

  const setFieldTouched = useCallback(<K extends keyof T>(field: K) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  }, []);

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  return { values, errors, touched, setValue, setError, setFieldTouched, reset };
}

// useNetworkStatus — connectivity awareness
function useNetworkStatus() {
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected ?? false);
    });
    return unsubscribe;
  }, []);

  return isConnected;
}

// usePrevious — track previous value
function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T>();
  useEffect(() => {
    ref.current = value;
  }, [value]);
  return ref.current;
}
```

---

## Composition Patterns

```tsx
// Compound components pattern
const Accordion = ({ children }: { children: React.ReactNode }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <AccordionContext.Provider value={{ openIndex, setOpenIndex }}>
      {children}
    </AccordionContext.Provider>
  );
};

Accordion.Item = ({ index, title, children }: AccordionItemProps) => {
  const { openIndex, setOpenIndex } = useAccordionContext();
  const isOpen = openIndex === index;

  return (
    <View>
      <Pressable onPress={() => setOpenIndex(isOpen ? null : index)}>
        <Text>{title}</Text>
      </Pressable>
      {isOpen && children}
    </View>
  );
};

// Usage
<Accordion>
  <Accordion.Item index={0} title="Section 1">
    <Text>Content 1</Text>
  </Accordion.Item>
  <Accordion.Item index={1} title="Section 2">
    <Text>Content 2</Text>
  </Accordion.Item>
</Accordion>
```

---

## Key Takeaways

:::info Summary
- `useRef` for DOM refs and mutable values that don't trigger re-renders
- `useMemo` for expensive computations, `useCallback` for stable function references
- Context API for shared state — but split contexts to avoid unnecessary re-renders
- Custom hooks extract and reuse stateful logic across components
- Composition patterns (compound components, render props) for flexible APIs
:::

## Next Steps

→ Continue to [Module 3: React Native Core](/docs/03-react-native-core/architecture)
