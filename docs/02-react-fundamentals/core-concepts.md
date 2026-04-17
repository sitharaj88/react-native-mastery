---
sidebar_position: 1
title: Core Concepts
description: React components, JSX, props, state, and the hooks ecosystem
---

# React Core Concepts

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
    <div className="value">Beginner</div>
  </div>
</div>

## Components & JSX

React applications are built from **components** — reusable, self-contained pieces of UI. In React Native, components render to native platform views instead of DOM elements.

```tsx
// Functional component (industry standard)
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface WelcomeProps {
  name: string;
  role?: string;
}

const Welcome: React.FC<WelcomeProps> = ({ name, role = 'Developer' }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>Hello, {name}!</Text>
      <Text style={styles.role}>{role}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16 },
  greeting: { fontSize: 24, fontWeight: 'bold' },
  role: { fontSize: 16, color: '#666' },
});

export default Welcome;
```

### JSX Rules

```tsx
// 1. Single root element (or Fragment)
const Component = () => (
  <>
    <Text>First</Text>
    <Text>Second</Text>
  </>
);

// 2. All tags must be closed
<Image source={require('./logo.png')} />

// 3. JavaScript expressions in curly braces
<Text>{`Score: ${score}/100`}</Text>

// 4. Conditional rendering
{isLoggedIn && <UserDashboard />}
{isLoading ? <ActivityIndicator /> : <Content />}

// 5. Rendering lists
{items.map(item => (
  <ListItem key={item.id} title={item.name} />
))}
```

---

## Props & Children

```tsx
// Props are read-only inputs to components
interface CardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  onPress?: () => void;
}

const Card: React.FC<CardProps> = ({ title, subtitle, children, onPress }) => (
  <Pressable onPress={onPress} style={styles.card}>
    <Text style={styles.title}>{title}</Text>
    {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    <View style={styles.content}>{children}</View>
  </Pressable>
);

// Usage
<Card title="Profile" subtitle="Manage your account" onPress={handlePress}>
  <Avatar uri={user.avatar} />
  <Text>{user.name}</Text>
</Card>

// Render props pattern
interface DataFetcherProps<T> {
  url: string;
  children: (data: T, loading: boolean) => React.ReactNode;
}
```

---

## useState

```tsx
import { useState } from 'react';

const Counter = () => {
  // Simple state
  const [count, setCount] = useState(0);

  // Object state
  const [form, setForm] = useState({
    name: '',
    email: '',
    agree: false,
  });

  // Functional update (when new state depends on previous)
  const increment = () => setCount(prev => prev + 1);

  // Updating object state (always spread to maintain immutability)
  const updateName = (name: string) => {
    setForm(prev => ({ ...prev, name }));
  };

  // Lazy initialization (expensive computations)
  const [data, setData] = useState(() => {
    return computeExpensiveInitialValue();
  });

  return (
    <View>
      <Text>Count: {count}</Text>
      <Button title="Increment" onPress={increment} />
    </View>
  );
};
```

---

## useReducer

Best for complex state logic with multiple related values:

```tsx
interface FormState {
  values: { email: string; password: string };
  errors: { email?: string; password?: string };
  isSubmitting: boolean;
}

type FormAction =
  | { type: 'SET_FIELD'; field: string; value: string }
  | { type: 'SET_ERROR'; field: string; error: string }
  | { type: 'SUBMIT_START' }
  | { type: 'SUBMIT_SUCCESS' }
  | { type: 'SUBMIT_ERROR'; errors: Record<string, string> }
  | { type: 'RESET' };

const initialState: FormState = {
  values: { email: '', password: '' },
  errors: {},
  isSubmitting: false,
};

function formReducer(state: FormState, action: FormAction): FormState {
  switch (action.type) {
    case 'SET_FIELD':
      return {
        ...state,
        values: { ...state.values, [action.field]: action.value },
        errors: { ...state.errors, [action.field]: undefined },
      };
    case 'SUBMIT_START':
      return { ...state, isSubmitting: true, errors: {} };
    case 'SUBMIT_SUCCESS':
      return { ...initialState };
    case 'SUBMIT_ERROR':
      return { ...state, isSubmitting: false, errors: action.errors };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

const LoginForm = () => {
  const [state, dispatch] = useReducer(formReducer, initialState);

  const handleSubmit = async () => {
    dispatch({ type: 'SUBMIT_START' });
    try {
      await login(state.values);
      dispatch({ type: 'SUBMIT_SUCCESS' });
    } catch (error) {
      dispatch({ type: 'SUBMIT_ERROR', errors: { email: error.message } });
    }
  };
};
```

---

## useEffect

```tsx
import { useEffect } from 'react';

const UserProfile = ({ userId }: { userId: string }) => {
  const [user, setUser] = useState<User | null>(null);

  // Runs after every render where userId changes
  useEffect(() => {
    let cancelled = false;

    const loadUser = async () => {
      const data = await fetchUser(userId);
      if (!cancelled) setUser(data);
    };

    loadUser();

    // Cleanup function (runs before next effect or unmount)
    return () => {
      cancelled = true;
    };
  }, [userId]); // Dependency array

  // Run once on mount
  useEffect(() => {
    Analytics.trackScreenView('UserProfile');
  }, []); // Empty dependency array = mount only

  // Subscription pattern
  useEffect(() => {
    const subscription = eventEmitter.subscribe('notification', handleNotification);
    return () => subscription.unsubscribe();
  }, []);
};
```

:::caution Common Pitfalls
- **Missing dependencies** — always include all values used inside the effect
- **Infinite loops** — creating objects/arrays in render that are used as deps
- **Race conditions** — use cleanup flags for async operations
- **No async effect** — `useEffect` callback can't be async directly
:::

---

## Key Takeaways

:::info Summary
- Functional components with hooks are the standard for React Native
- `useState` for simple state, `useReducer` for complex state logic
- `useEffect` for side effects with proper cleanup
- Props are immutable — use callbacks to communicate child → parent
- Always provide `key` props when rendering lists
:::

## Next Steps

→ Continue to [Advanced React](/docs/02-react-fundamentals/advanced-react)
