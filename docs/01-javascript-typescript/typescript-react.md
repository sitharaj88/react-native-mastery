---
sidebar_position: 4
title: TypeScript + React
description: Typing React components, hooks, and event handlers with TypeScript
---

# TypeScript + React

<div className="module-info">
  <div className="module-info-item">
    <div className="label">Module</div>
    <div className="value">1 of 13</div>
  </div>
  <div className="module-info-item">
    <div className="label">Duration</div>
    <div className="value">0.5 Weeks</div>
  </div>
  <div className="module-info-item">
    <div className="label">Difficulty</div>
    <div className="value">Intermediate</div>
  </div>
</div>

## Component Props Typing

```tsx
// Basic props interface
interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  icon,
}) => (
  <Pressable onPress={onPress} disabled={disabled || loading}>
    {icon}
    {loading ? <ActivityIndicator /> : <Text>{title}</Text>}
  </Pressable>
);

// Props with children
interface CardProps {
  title: string;
  children: React.ReactNode;
  footer?: React.ReactElement;
}

const Card: React.FC<CardProps> = ({ title, children, footer }) => (
  <View>
    <Text>{title}</Text>
    {children}
    {footer}
  </View>
);

// Generic component props
interface SelectProps<T> {
  options: T[];
  value: T;
  onChange: (value: T) => void;
  getLabel: (option: T) => string;
  getKey: (option: T) => string;
}

function Select<T>({ options, value, onChange, getLabel, getKey }: SelectProps<T>) {
  return (
    <View>
      {options.map(option => (
        <Pressable key={getKey(option)} onPress={() => onChange(option)}>
          <Text>{getLabel(option)}</Text>
        </Pressable>
      ))}
    </View>
  );
}
```

---

## Hooks Typing

```tsx
// useState
const [user, setUser] = useState<User | null>(null);
const [items, setItems] = useState<Product[]>([]);
const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');

// useReducer
interface CounterState {
  count: number;
  step: number;
}

type CounterAction =
  | { type: 'increment' }
  | { type: 'decrement' }
  | { type: 'setStep'; payload: number }
  | { type: 'reset' };

function counterReducer(state: CounterState, action: CounterAction): CounterState {
  switch (action.type) {
    case 'increment': return { ...state, count: state.count + state.step };
    case 'decrement': return { ...state, count: state.count - state.step };
    case 'setStep': return { ...state, step: action.payload };
    case 'reset': return { count: 0, step: 1 };
  }
}

const [state, dispatch] = useReducer(counterReducer, { count: 0, step: 1 });

// useRef
const inputRef = useRef<TextInput>(null);
const timerRef = useRef<NodeJS.Timeout | null>(null);
const scrollRef = useRef<ScrollView>(null);

// useCallback
const handlePress = useCallback((id: string) => {
  navigation.navigate('Detail', { id });
}, [navigation]);

// useMemo
const sortedItems = useMemo(() => {
  return [...items].sort((a, b) => a.name.localeCompare(b.name));
}, [items]);
```

---

## Custom Hooks with TypeScript

```tsx
// useAsync hook
interface UseAsyncState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

function useAsync<T>(asyncFn: () => Promise<T>, deps: unknown[] = []): UseAsyncState<T> {
  const [state, setState] = useState<UseAsyncState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;
    setState(prev => ({ ...prev, loading: true, error: null }));

    asyncFn()
      .then(data => {
        if (!cancelled) setState({ data, loading: false, error: null });
      })
      .catch(error => {
        if (!cancelled) setState({ data: null, loading: false, error: error.message });
      });

    return () => { cancelled = true; };
  }, deps);

  return state;
}

// Usage
const { data: users, loading, error } = useAsync(() => fetchUsers(), []);

// useToggle hook
function useToggle(initial = false): [boolean, () => void] {
  const [value, setValue] = useState(initial);
  const toggle = useCallback(() => setValue(v => !v), []);
  return [value, toggle];
}

// useDebounce hook
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
```

---

## Event Handler Typing

```tsx
import { GestureResponderEvent, NativeSyntheticEvent, TextInputChangeEventData } from 'react-native';

// Press events
const handlePress = (event: GestureResponderEvent) => {
  console.log('Pressed at:', event.nativeEvent.locationX);
};

// Text input events
const handleChange = (e: NativeSyntheticEvent<TextInputChangeEventData>) => {
  console.log('New value:', e.nativeEvent.text);
};

// Simple text change
const handleTextChange = (text: string) => {
  setSearchQuery(text);
};

// Scroll events
import { NativeScrollEvent } from 'react-native';
const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
  const offsetY = event.nativeEvent.contentOffset.y;
};

// FlatList typing
<FlatList<User>
  data={users}
  renderItem={({ item, index }: { item: User; index: number }) => (
    <UserCard user={item} />
  )}
  keyExtractor={(item: User) => item.id}
/>
```

---

## Package Management: npm & yarn

```bash
# Initialize a new project
npm init -y
yarn init -y

# Install dependencies
npm install react-native
yarn add react-native

# Install dev dependencies
npm install --save-dev typescript @types/react
yarn add --dev typescript @types/react

# Install specific version
npm install react-native@0.73.0
yarn add react-native@0.73.0

# Global install
npm install -g expo-cli
yarn global add expo-cli

# Scripts
npm run start
yarn start

# Lock files
# npm → package-lock.json
# yarn → yarn.lock
```

:::tip Enterprise Best Practice
Always commit lock files (`package-lock.json` or `yarn.lock`) to ensure reproducible builds across your team.
:::

---

## Key Takeaways

:::info Summary
- Type all component props with interfaces for safety and documentation
- Use generics for reusable components (`Select<T>`, `List<T>`)
- Type `useState` explicitly when the initial value doesn't convey the full type
- Custom hooks should return well-typed interfaces
- Use discriminated unions for state machine patterns in reducers
:::

## Next Steps

→ Continue to [Module 2: React Fundamentals](/docs/02-react-fundamentals/core-concepts)
