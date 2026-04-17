---
sidebar_position: 1
title: Design Patterns
description: Essential software design patterns for React Native applications
---

# Design Patterns

## Observer Pattern — Event Systems

```typescript
// EventBus for cross-feature communication
type EventMap = {
  'auth:login': { userId: string };
  'auth:logout': undefined;
  'cart:updated': { itemCount: number };
  'notification:received': { title: string; body: string };
};

class EventBus {
  private listeners = new Map<string, Set<Function>>();

  on<K extends keyof EventMap>(event: K, callback: (data: EventMap[K]) => void) {
    if (!this.listeners.has(event)) this.listeners.set(event, new Set());
    this.listeners.get(event)!.add(callback);
    return () => this.listeners.get(event)?.delete(callback);
  }

  emit<K extends keyof EventMap>(event: K, data: EventMap[K]) {
    this.listeners.get(event)?.forEach(cb => cb(data));
  }
}

export const eventBus = new EventBus();

// Usage
eventBus.on('auth:login', ({ userId }) => analytics.identify(userId));
eventBus.emit('auth:login', { userId: '123' });
```

---

## Strategy Pattern — Interchangeable Algorithms

```typescript
// Different authentication strategies
interface AuthStrategy {
  authenticate(): Promise<AuthResult>;
}

class GoogleAuthStrategy implements AuthStrategy {
  async authenticate(): Promise<AuthResult> {
    const { idToken } = await GoogleSignin.signIn();
    return firebase.auth().signInWithCredential(
      firebase.auth.GoogleAuthProvider.credential(idToken)
    );
  }
}

class AppleAuthStrategy implements AuthStrategy {
  async authenticate(): Promise<AuthResult> {
    const { identityToken, nonce } = await appleAuth.performRequest({ /* ... */ });
    return firebase.auth().signInWithCredential(
      firebase.auth.AppleAuthProvider.credential(identityToken, nonce)
    );
  }
}

class EmailAuthStrategy implements AuthStrategy {
  constructor(private email: string, private password: string) {}
  async authenticate(): Promise<AuthResult> {
    return firebase.auth().signInWithEmailAndPassword(this.email, this.password);
  }
}

// Usage — interchangeable at runtime
const login = async (strategy: AuthStrategy) => {
  const result = await strategy.authenticate();
  return result.user;
};
```

---

## Repository Pattern

```typescript
interface Repository<T> {
  getAll(): Promise<T[]>;
  getById(id: string): Promise<T | null>;
  create(item: Omit<T, 'id'>): Promise<T>;
  update(id: string, item: Partial<T>): Promise<T>;
  delete(id: string): Promise<void>;
}

class FirestoreRepository<T extends { id: string }> implements Repository<T> {
  constructor(private collectionName: string) {}

  async getAll(): Promise<T[]> {
    const snapshot = await firestore().collection(this.collectionName).get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as T));
  }

  async getById(id: string): Promise<T | null> {
    const doc = await firestore().collection(this.collectionName).doc(id).get();
    return doc.exists ? { id: doc.id, ...doc.data() } as T : null;
  }

  async create(item: Omit<T, 'id'>): Promise<T> {
    const ref = await firestore().collection(this.collectionName).add(item);
    return { id: ref.id, ...item } as T;
  }

  async update(id: string, item: Partial<T>): Promise<T> {
    await firestore().collection(this.collectionName).doc(id).update(item);
    return this.getById(id) as Promise<T>;
  }

  async delete(id: string): Promise<void> {
    await firestore().collection(this.collectionName).doc(id).delete();
  }
}

// Usage
const productRepo = new FirestoreRepository<Product>('products');
const orderRepo = new FirestoreRepository<Order>('orders');
```

---

## Factory Pattern

```typescript
// Notification factory
const createNotification = (type: string, data: any): Notification => {
  switch (type) {
    case 'order':
      return { title: 'Order Update', body: `Order #${data.id} is ${data.status}`, icon: 'package' };
    case 'promo':
      return { title: data.title, body: data.description, icon: 'tag' };
    case 'social':
      return { title: `${data.user} ${data.action}`, body: data.message, icon: 'heart' };
    default:
      return { title: 'Notification', body: data.message, icon: 'bell' };
  }
};
```

---

## Adapter Pattern

```typescript
// Unified storage interface wrapping different backends
interface StorageAdapter {
  get<T>(key: string): Promise<T | null>;
  set<T>(key: string, value: T): Promise<void>;
  remove(key: string): Promise<void>;
}

class MMKVAdapter implements StorageAdapter {
  private storage = new MMKV();
  async get<T>(key: string) { return JSON.parse(this.storage.getString(key) ?? 'null'); }
  async set<T>(key: string, value: T) { this.storage.set(key, JSON.stringify(value)); }
  async remove(key: string) { this.storage.delete(key); }
}

class AsyncStorageAdapter implements StorageAdapter {
  async get<T>(key: string) { return JSON.parse(await AsyncStorage.getItem(key) ?? 'null'); }
  async set<T>(key: string, value: T) { await AsyncStorage.setItem(key, JSON.stringify(value)); }
  async remove(key: string) { await AsyncStorage.removeItem(key); }
}

// Swap implementations without changing consuming code
const storage: StorageAdapter = new MMKVAdapter();
```

---

## Key Takeaways

:::info Summary
- **Observer**: Decouple feature communication with an event bus
- **Strategy**: Swap algorithms (auth, payments, analytics) at runtime
- **Repository**: Abstract data access behind a common interface
- **Factory**: Create objects without specifying exact classes
- **Adapter**: Wrap incompatible interfaces behind a unified API
:::

## Next Steps

→ Continue to [State Patterns](/docs/patterns/state-patterns)
