---
sidebar_position: 3
title: Clean Architecture
description: Implementing Clean Architecture with use cases, repositories, and dependency injection
---

# Clean Architecture

## The Clean Architecture Layers

```
┌──────────────────────────────────────┐
│           UI / Screens               │  ← Presentation Layer
├──────────────────────────────────────┤
│     Hooks / ViewModels               │  ← Presentation Logic
├──────────────────────────────────────┤
│      Use Cases / Interactors         │  ← Domain Layer
├──────────────────────────────────────┤
│  Repositories (interfaces)           │  ← Domain Contracts
├──────────────────────────────────────┤
│  Repository Implementations          │  ← Data Layer
│  (API, Storage, Cache)               │
└──────────────────────────────────────┘
```

---

## Domain Layer — Use Cases

```typescript
// domain/usecases/GetProductsUseCase.ts
interface ProductRepository {
  getProducts(filters: ProductFilters): Promise<Product[]>;
  getProductById(id: string): Promise<Product>;
}

class GetProductsUseCase {
  constructor(private productRepo: ProductRepository) {}

  async execute(filters: ProductFilters): Promise<Product[]> {
    const products = await this.productRepo.getProducts(filters);
    // Business logic: sort by relevance, filter discontinued
    return products
      .filter(p => p.status !== 'discontinued')
      .sort((a, b) => b.rating - a.rating);
  }
}

// domain/usecases/PlaceOrderUseCase.ts
class PlaceOrderUseCase {
  constructor(
    private orderRepo: OrderRepository,
    private paymentService: PaymentService,
    private inventoryRepo: InventoryRepository,
  ) {}

  async execute(order: OrderInput): Promise<Order> {
    // 1. Verify inventory
    const available = await this.inventoryRepo.checkAvailability(order.items);
    if (!available) throw new InsufficientInventoryError();

    // 2. Process payment
    const payment = await this.paymentService.charge(order.total, order.paymentMethod);
    if (!payment.success) throw new PaymentFailedError(payment.error);

    // 3. Create order
    return this.orderRepo.create({ ...order, paymentId: payment.id });
  }
}
```

---

## Data Layer — Repository Implementations

```typescript
// data/repositories/ProductRepositoryImpl.ts
class ProductRepositoryImpl implements ProductRepository {
  constructor(
    private apiClient: ApiClient,
    private cache: CacheService,
  ) {}

  async getProducts(filters: ProductFilters): Promise<Product[]> {
    const cacheKey = `products:${JSON.stringify(filters)}`;
    const cached = await this.cache.get<Product[]>(cacheKey);
    if (cached) return cached;

    const response = await this.apiClient.get('/products', { params: filters });
    await this.cache.set(cacheKey, response.data, { ttl: 300 }); // 5 min
    return response.data;
  }

  async getProductById(id: string): Promise<Product> {
    const response = await this.apiClient.get(`/products/${id}`);
    return response.data;
  }
}
```

---

## Presentation Layer — Hooks

```typescript
// features/products/hooks/useProducts.ts
const useProducts = (filters: ProductFilters) => {
  const getProducts = useMemo(
    () => new GetProductsUseCase(new ProductRepositoryImpl(apiClient, cache)),
    []
  );

  return useQuery({
    queryKey: ['products', filters],
    queryFn: () => getProducts.execute(filters),
  });
};

// features/checkout/hooks/useCheckout.ts
const useCheckout = () => {
  const placeOrder = useMemo(
    () => new PlaceOrderUseCase(orderRepo, paymentService, inventoryRepo),
    []
  );

  return useMutation({
    mutationFn: (order: OrderInput) => placeOrder.execute(order),
    onSuccess: (order) => {
      navigation.navigate('OrderConfirmation', { orderId: order.id });
    },
  });
};
```

---

## Dependency Injection

```typescript
// Simple DI container
class Container {
  private services = new Map<string, any>();

  register<T>(key: string, factory: () => T): void {
    this.services.set(key, factory);
  }

  resolve<T>(key: string): T {
    const factory = this.services.get(key);
    if (!factory) throw new Error(`Service not found: ${key}`);
    return factory();
  }
}

const container = new Container();
container.register('apiClient', () => new ApiClient(env.API_URL));
container.register('productRepo', () =>
  new ProductRepositoryImpl(container.resolve('apiClient'), container.resolve('cache'))
);

// Or simply use React Context for DI
const ServiceContext = createContext<Services>(null!);
const useServices = () => useContext(ServiceContext);
```

---

## Key Takeaways

:::info Summary
- Clean Architecture separates **what** (domain) from **how** (data/presentation)
- Use Cases encapsulate business logic and are framework-independent
- Repositories abstract data access behind interfaces
- Hooks serve as the glue between domain logic and React components
- This architecture enables easy testing (mock repositories)
:::

## Next Steps

→ Continue to [Design Patterns](/docs/patterns/design-patterns)
