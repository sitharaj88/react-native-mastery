---
sidebar_position: 1
title: Local & Global State
description: useState, useReducer, Context API, Redux Toolkit, and RTK Query
---

# Local & Global State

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

## State Management Decision Tree

| Scenario | Solution |
|----------|----------|
| Component-local UI state | `useState` / `useReducer` |
| Shared state (few consumers) | Context API |
| Complex global state | Redux Toolkit / Zustand |
| Server state (API data) | TanStack Query / RTK Query |
| Persistent state | MMKV / AsyncStorage |
| Complex workflows | XState |

---

## Redux Toolkit

The industry standard for complex enterprise state management:

```bash
npm install @reduxjs/toolkit react-redux
```

### Store Setup

```typescript
// store/index.ts
import { configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import authReducer from './slices/authSlice';
import cartReducer from './slices/cartSlice';
import { apiSlice } from './api/apiSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    [apiSlice.reducerPath]: apiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Type-safe hooks
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

### Creating Slices

```typescript
// store/slices/cartSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  total: number;
}

const initialState: CartState = {
  items: [],
  total: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<Omit<CartItem, 'quantity'>>) => {
      const existing = state.items.find(item => item.id === action.payload.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
      state.total = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    },
    removeItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      state.total = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    },
    clearCart: (state) => {
      state.items = [];
      state.total = 0;
    },
  },
});

export const { addItem, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

// Selectors
export const selectCartItems = (state: RootState) => state.cart.items;
export const selectCartTotal = (state: RootState) => state.cart.total;
export const selectCartItemCount = (state: RootState) =>
  state.cart.items.reduce((count, item) => count + item.quantity, 0);
```

### RTK Query

```typescript
// store/api/apiSlice.ts
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
}

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.example.com',
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.token;
      if (token) headers.set('authorization', `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ['Product', 'User', 'Order'],
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      query: () => '/products',
      providesTags: ['Product'],
    }),
    getProduct: builder.query<Product, string>({
      query: (id) => `/products/${id}`,
      providesTags: (result, error, id) => [{ type: 'Product', id }],
    }),
    createProduct: builder.mutation<Product, Partial<Product>>({
      query: (body) => ({
        url: '/products',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Product'],
    }),
  }),
});

export const { useGetProductsQuery, useGetProductQuery, useCreateProductMutation } = apiSlice;
```

### Usage in Components

```tsx
const ProductList = () => {
  const { data: products, isLoading, error, refetch } = useGetProductsQuery();
  const dispatch = useAppDispatch();

  if (isLoading) return <ActivityIndicator />;
  if (error) return <ErrorView onRetry={refetch} />;

  return (
    <FlatList
      data={products}
      renderItem={({ item }) => (
        <ProductCard
          product={item}
          onAddToCart={() => dispatch(addItem(item))}
        />
      )}
    />
  );
};
```

---

## Key Takeaways

:::info Summary
- **Redux Toolkit** eliminates Redux boilerplate with `createSlice` and Immer
- **RTK Query** handles caching, invalidation, and loading states automatically
- Type-safe hooks (`useAppDispatch`, `useAppSelector`) prevent runtime errors
- Use `createSelector` from Reselect for memoized derived state
- Tag-based cache invalidation keeps UI in sync with server
:::

## Next Steps

→ Continue to [Modern State](/docs/05-state-management/modern-state)
