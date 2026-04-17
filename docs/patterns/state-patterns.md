---
sidebar_position: 2
title: State Patterns
description: State management patterns for scalable React Native applications
---

# State Patterns

## Container/Presenter Pattern

Separate logic (Container) from UI (Presenter):

```tsx
// containers/ProductListContainer.tsx — Logic
const ProductListContainer = () => {
  const { data, isLoading, error, refetch } = useProducts();
  const { addItem } = useCart();

  const handleAddToCart = useCallback((product: Product) => {
    addItem(product);
    haptics.impact();
  }, [addItem]);

  return (
    <ProductListPresenter
      products={data ?? []}
      isLoading={isLoading}
      error={error}
      onRefresh={refetch}
      onAddToCart={handleAddToCart}
    />
  );
};

// presenters/ProductListPresenter.tsx — Pure UI
interface ProductListPresenterProps {
  products: Product[];
  isLoading: boolean;
  error: Error | null;
  onRefresh: () => void;
  onAddToCart: (product: Product) => void;
}

const ProductListPresenter = ({
  products,
  isLoading,
  error,
  onRefresh,
  onAddToCart,
}: ProductListPresenterProps) => {
  if (error) return <ErrorView error={error} onRetry={onRefresh} />;

  return (
    <FlatList
      data={products}
      renderItem={({ item }) => (
        <ProductCard product={item} onAddToCart={() => onAddToCart(item)} />
      )}
      refreshing={isLoading}
      onRefresh={onRefresh}
    />
  );
};
```

---

## Compound Components

```tsx
// Select component with compound pattern
const Select = ({ children, value, onChange }: SelectProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <SelectContext.Provider value={{ value, onChange, isOpen, setIsOpen }}>
      <View>{children}</View>
    </SelectContext.Provider>
  );
};

Select.Trigger = ({ children }: { children: React.ReactNode }) => {
  const { setIsOpen, value } = useSelectContext();
  return (
    <Pressable onPress={() => setIsOpen(prev => !prev)}>
      {children ?? <Text>{value}</Text>}
    </Pressable>
  );
};

Select.Options = ({ children }: { children: React.ReactNode }) => {
  const { isOpen } = useSelectContext();
  if (!isOpen) return null;
  return <View style={styles.dropdown}>{children}</View>;
};

Select.Option = ({ value, label }: { value: string; label: string }) => {
  const { onChange, setIsOpen, value: selected } = useSelectContext();
  return (
    <Pressable
      onPress={() => { onChange(value); setIsOpen(false); }}
      style={[styles.option, value === selected && styles.selected]}
    >
      <Text>{label}</Text>
    </Pressable>
  );
};

// Usage — flexible composition
<Select value={country} onChange={setCountry}>
  <Select.Trigger />
  <Select.Options>
    <Select.Option value="us" label="United States" />
    <Select.Option value="uk" label="United Kingdom" />
    <Select.Option value="in" label="India" />
  </Select.Options>
</Select>
```

---

## Custom Hook Patterns

### Feature Hook

```typescript
const useAuth = () => {
  const store = useAuthStore();
  const queryClient = useQueryClient();

  const login = useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      store.setUser(data.user);
      store.setToken(data.token);
    },
  });

  const logout = useCallback(async () => {
    store.clear();
    queryClient.clear();
    await authApi.logout();
  }, [store, queryClient]);

  return {
    user: store.user,
    isAuthenticated: store.isAuthenticated,
    login: login.mutateAsync,
    logout,
    isLoggingIn: login.isPending,
    loginError: login.error,
  };
};
```

### Composition Hook

```typescript
const useProductDetail = (productId: string) => {
  const product = useProduct(productId);
  const reviews = useProductReviews(productId);
  const { addItem } = useCart();
  const { isFavorite, toggle } = useFavorite(productId);

  return {
    product: product.data,
    reviews: reviews.data,
    isLoading: product.isLoading || reviews.isLoading,
    addToCart: () => product.data && addItem(product.data),
    isFavorite,
    toggleFavorite: toggle,
  };
};
```

---

## Reducer Pattern for Complex State

```typescript
type FormState = {
  values: Record<string, string>;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
  isSubmitting: boolean;
};

type FormAction =
  | { type: 'SET_VALUE'; field: string; value: string }
  | { type: 'SET_ERROR'; field: string; error: string }
  | { type: 'SET_TOUCHED'; field: string }
  | { type: 'SUBMIT_START' }
  | { type: 'SUBMIT_END' }
  | { type: 'RESET' };

const formReducer = (state: FormState, action: FormAction): FormState => {
  switch (action.type) {
    case 'SET_VALUE':
      return { ...state, values: { ...state.values, [action.field]: action.value } };
    case 'SET_ERROR':
      return { ...state, errors: { ...state.errors, [action.field]: action.error } };
    case 'SET_TOUCHED':
      return { ...state, touched: { ...state.touched, [action.field]: true } };
    case 'SUBMIT_START':
      return { ...state, isSubmitting: true };
    case 'SUBMIT_END':
      return { ...state, isSubmitting: false };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
};
```

---

## Key Takeaways

:::info Summary
- **Container/Presenter** separates logic from UI for testability
- **Compound Components** enable flexible, composable UI APIs
- **Feature Hooks** encapsulate all logic for a feature in one hook
- **useReducer** for complex state with many transitions
- Compose small, focused hooks into feature-level hooks
:::

## Next Steps

→ Continue to [Component Patterns](/docs/patterns/component-patterns)
