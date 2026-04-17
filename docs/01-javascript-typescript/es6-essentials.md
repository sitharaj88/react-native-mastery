---
sidebar_position: 1
title: ES6+ Essentials
description: Master modern JavaScript features essential for React Native development
---

# ES6+ Essentials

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
    <div className="value">Beginner</div>
  </div>
</div>

## Overview

Modern JavaScript (ES6+) forms the foundation of every React Native application. This module covers the essential features you'll use daily when building mobile apps.

---

## Variable Declarations

### `let` and `const`

```javascript
// const for values that won't be reassigned
const API_BASE_URL = 'https://api.example.com';
const MAX_RETRIES = 3;

// let for values that change
let currentUser = null;
let retryCount = 0;

// Block scoping
if (true) {
  let blockScoped = 'only accessible here';
  const alsoBlockScoped = true;
}
// blockScoped is not accessible here
```

:::tip Best Practice
Default to `const`. Use `let` only when reassignment is necessary. Never use `var` in modern JavaScript.
:::

---

## Arrow Functions

```javascript
// Traditional function
function greetUser(name) {
  return `Hello, ${name}!`;
}

// Arrow function (concise)
const greetUser = (name) => `Hello, ${name}!`;

// Multi-line arrow function
const processUser = (user) => {
  const fullName = `${user.firstName} ${user.lastName}`;
  return { ...user, fullName };
};

// Common in React Native event handlers
<Pressable onPress={() => navigation.navigate('Profile')} />

// Implicit return with objects (wrap in parentheses)
const createUser = (name, email) => ({ name, email, createdAt: Date.now() });
```

---

## Destructuring

### Object Destructuring

```javascript
// Basic destructuring
const { name, email, role } = user;

// Renaming
const { name: userName, email: userEmail } = user;

// Default values
const { theme = 'light', fontSize = 16 } = settings;

// Nested destructuring
const { address: { city, zipCode } } = userProfile;

// In function parameters (very common in React Native)
const UserCard = ({ name, avatar, onPress }) => (
  <Pressable onPress={onPress}>
    <Image source={{ uri: avatar }} />
    <Text>{name}</Text>
  </Pressable>
);
```

### Array Destructuring

```javascript
// Basic
const [first, second, third] = ['React', 'Native', 'Training'];

// Skip elements
const [, , third] = [1, 2, 3]; // third = 3

// Rest element
const [head, ...tail] = [1, 2, 3, 4, 5];

// Swap variables
let a = 1, b = 2;
[a, b] = [b, a];

// Common with React hooks
const [count, setCount] = useState(0);
const [isLoading, setIsLoading] = useState(true);
```

---

## Template Literals

```javascript
const name = 'React Native';
const version = '0.73';

// String interpolation
const message = `Welcome to ${name} v${version}!`;

// Multi-line strings
const query = `
  SELECT * FROM users
  WHERE active = true
  ORDER BY created_at DESC
  LIMIT ${pageSize}
`;

// Tagged templates (used in styled-components)
const StyledView = styled.View`
  padding: ${(props) => props.spacing}px;
  background-color: ${(props) => props.theme.background};
`;
```

---

## Spread and Rest Operators

```javascript
// Spread with arrays
const basicModules = ['JS', 'TypeScript', 'React'];
const allModules = [...basicModules, 'React Native', 'Navigation'];

// Spread with objects (immutable updates — critical for React state)
const updatedUser = { ...user, name: 'New Name', updatedAt: Date.now() };

// Nested spread (deep updates)
const updatedSettings = {
  ...settings,
  theme: { ...settings.theme, primaryColor: '#6C63FF' },
};

// Rest in functions
const logWithTimestamp = (message, ...args) => {
  console.log(`[${new Date().toISOString()}] ${message}`, ...args);
};

// Rest in destructuring
const { id, ...userWithoutId } = user;
```

---

## Optional Chaining & Nullish Coalescing

```javascript
// Optional chaining (?.)
const city = user?.address?.city;
const firstItem = data?.items?.[0];
const result = user?.getFullName?.();

// Nullish coalescing (??)
const displayName = user.nickname ?? user.name ?? 'Anonymous';
const port = config.port ?? 3000;

// Combined (very common in React Native)
const avatarUrl = user?.profile?.avatar ?? 'https://default-avatar.png';

// Optional chaining with assignment
const theme = userPreferences?.theme ?? 'system';
```

:::caution
`??` only checks for `null` and `undefined`, unlike `||` which also treats `0`, `''`, and `false` as falsy. Use `??` when `0` or `''` are valid values.
:::

---

## Short-Circuit Evaluation

```javascript
// Logical AND for conditional rendering (React pattern)
{isLoggedIn && <UserDashboard />}
{items.length > 0 && <ItemList items={items} />}

// Logical OR for defaults
const name = user.name || 'Guest';

// Combining with optional chaining
const profileImage = user?.avatar?.url || DEFAULT_AVATAR;
```

---

## Enhanced Object Literals

```javascript
// Property shorthand
const name = 'React Native';
const version = '0.73';
const framework = { name, version }; // { name: 'React Native', version: '0.73' }

// Computed property names
const field = 'email';
const formData = { [field]: 'user@example.com' };

// Method shorthand
const api = {
  async fetchUsers() {
    const response = await fetch('/api/users');
    return response.json();
  },
  getBaseUrl() {
    return API_BASE_URL;
  },
};
```

---

## Modules (Import/Export)

```javascript
// Named exports
export const API_URL = 'https://api.example.com';
export const formatDate = (date) => date.toLocaleDateString();
export const UserCard = ({ name }) => <Text>{name}</Text>;

// Default export
export default function App() {
  return <NavigationContainer>{/* ... */}</NavigationContainer>;
}

// Named imports
import { API_URL, formatDate, UserCard } from './utils';

// Default import
import App from './App';

// Renaming imports
import { formatDate as formatDateUtil } from './utils';

// Import all
import * as Utils from './utils';
```

---

## Key Takeaways

:::info Summary
- Use `const` by default, `let` when reassignment is needed
- Arrow functions for concise syntax and lexical `this`
- Destructuring for clean prop extraction in components
- Spread operator for immutable state updates
- Optional chaining and nullish coalescing for safe property access
- ES Modules for organizing React Native code
:::

## Next Steps

→ Continue to [Advanced JavaScript](/docs/01-javascript-typescript/advanced-javascript)
