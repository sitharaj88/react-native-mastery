---
sidebar_position: 2
title: Advanced JavaScript
description: Advanced JS patterns for professional React Native development
---

# Advanced JavaScript

<div className="module-info">
  <div className="module-info-item">
    <div className="label">Module</div>
    <div className="value">1 of 13</div>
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

## Array Methods

These functional array methods are used extensively in React Native for data transformation and rendering.

### `map` — Transform Data

```javascript
const users = [
  { id: 1, name: 'Alice', role: 'developer' },
  { id: 2, name: 'Bob', role: 'designer' },
];

// Transform for rendering
const userNames = users.map(user => user.name);

// In React Native JSX
const UserList = ({ users }) => (
  <FlatList
    data={users}
    renderItem={({ item }) => (
      <Text>{item.name} — {item.role}</Text>
    )}
    keyExtractor={item => item.id.toString()}
  />
);
```

### `filter` — Select Data

```javascript
const activeUsers = users.filter(user => user.isActive);
const admins = users.filter(user => user.role === 'admin');

// Chaining
const activeAdminNames = users
  .filter(user => user.isActive && user.role === 'admin')
  .map(user => user.name);
```

### `reduce` — Aggregate Data

```javascript
// Sum values
const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

// Group by category
const grouped = products.reduce((groups, product) => {
  const key = product.category;
  return { ...groups, [key]: [...(groups[key] || []), product] };
}, {});

// Build lookup map
const userMap = users.reduce((map, user) => {
  map[user.id] = user;
  return map;
}, {});
```

### `flatMap` — Map and Flatten

```javascript
const orders = [
  { id: 1, items: ['Phone', 'Case'] },
  { id: 2, items: ['Laptop', 'Mouse', 'Keyboard'] },
];

const allItems = orders.flatMap(order => order.items);
// ['Phone', 'Case', 'Laptop', 'Mouse', 'Keyboard']
```

### Other Essential Methods

```javascript
// find — first match
const user = users.find(u => u.id === targetId);

// some / every — boolean checks
const hasAdmin = users.some(u => u.role === 'admin');
const allVerified = users.every(u => u.isVerified);

// includes
const isSupported = ['ios', 'android', 'web'].includes(platform);

// findIndex
const index = items.findIndex(item => item.id === targetId);

// at (negative indexing)
const lastItem = items.at(-1);
```

---

## Promises

```javascript
// Creating a promise
const fetchUser = (id) => {
  return new Promise((resolve, reject) => {
    fetch(`/api/users/${id}`)
      .then(response => {
        if (!response.ok) throw new Error('User not found');
        return response.json();
      })
      .then(resolve)
      .catch(reject);
  });
};

// Promise.all — parallel execution
const [users, posts, comments] = await Promise.all([
  fetchUsers(),
  fetchPosts(),
  fetchComments(),
]);

// Promise.allSettled — all results regardless of failure
const results = await Promise.allSettled([
  fetchCriticalData(),
  fetchOptionalData(),
]);

results.forEach(result => {
  if (result.status === 'fulfilled') console.log(result.value);
  else console.error(result.reason);
});

// Promise.race — first to settle
const data = await Promise.race([
  fetchData(),
  timeout(5000), // Reject after 5s
]);
```

---

## Async/Await

```javascript
// Basic async function
const loadUserProfile = async (userId) => {
  try {
    const response = await fetch(`/api/users/${userId}`);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const user = await response.json();
    return user;
  } catch (error) {
    console.error('Failed to load profile:', error.message);
    throw error; // Re-throw for caller to handle
  }
};

// Sequential vs Parallel
// ❌ Sequential (slower)
const user = await fetchUser(id);
const posts = await fetchPosts(id);
const comments = await fetchComments(id);

// ✅ Parallel (faster)
const [user, posts, comments] = await Promise.all([
  fetchUser(id),
  fetchPosts(id),
  fetchComments(id),
]);

// In React Native with useEffect
useEffect(() => {
  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchUserProfile(userId);
      setUser(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  loadData();
}, [userId]);
```

---

## Error Handling Patterns

```javascript
// Custom error classes
class ApiError extends Error {
  constructor(message, statusCode, data) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.data = data;
  }
}

// Error boundary pattern for API calls
const safeApiCall = async (fn) => {
  try {
    const result = await fn();
    return { data: result, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

// Usage
const { data: user, error } = await safeApiCall(() => fetchUser(id));
if (error) {
  Alert.alert('Error', error.message);
}
```

---

## Closures & Higher-Order Functions

```javascript
// Closure for creating configurable functions
const createApiClient = (baseUrl) => {
  const headers = { 'Content-Type': 'application/json' };

  return {
    get: async (path) => {
      const response = await fetch(`${baseUrl}${path}`, { headers });
      return response.json();
    },
    post: async (path, body) => {
      const response = await fetch(`${baseUrl}${path}`, {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
      });
      return response.json();
    },
  };
};

const api = createApiClient('https://api.example.com');
const users = await api.get('/users');

// Higher-order function for retry logic
const withRetry = (fn, maxRetries = 3) => async (...args) => {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fn(...args);
    } catch (error) {
      if (attempt === maxRetries) throw error;
      await new Promise(r => setTimeout(r, 1000 * attempt));
    }
  }
};

const fetchWithRetry = withRetry(fetch, 3);
```

---

## Event Loop & Microtasks

Understanding the event loop is critical for React Native performance:

```javascript
console.log('1 — Synchronous');

setTimeout(() => console.log('2 — Macro task'), 0);

Promise.resolve().then(() => console.log('3 — Micro task'));

console.log('4 — Synchronous');

// Output: 1, 4, 3, 2
// Microtasks (Promises) execute before macrotasks (setTimeout)
```

:::info Why This Matters
In React Native, understanding the event loop helps you:
- Avoid blocking the JS thread with heavy computations
- Understand why `setState` batches updates
- Debug timing issues with animations and gestures
- Optimize `InteractionManager.runAfterInteractions()`
:::

---

## Key Takeaways

:::info Summary
- Array methods (`map`, `filter`, `reduce`) are the backbone of data transformation in React Native
- `async/await` with proper error handling for all network operations
- `Promise.all` for parallel data fetching to improve load times
- Closures for creating reusable, configurable utilities
- Understanding the event loop prevents performance issues
:::

## Next Steps

→ Continue to [TypeScript Fundamentals](/docs/01-javascript-typescript/typescript-fundamentals)
