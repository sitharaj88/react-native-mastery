---
sidebar_position: 3
title: TypeScript Fundamentals
description: TypeScript types, interfaces, generics, and utility types for React Native
---

# TypeScript Fundamentals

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

## Why TypeScript for React Native?

TypeScript is the **industry standard** for enterprise React Native development. It provides:

- **Compile-time error detection** — catch bugs before they reach production
- **IntelliSense & auto-completion** — faster development with better tooling
- **Self-documenting code** — types serve as living documentation
- **Safer refactoring** — confidence when modifying large codebases

---

## Basic Types

```typescript
// Primitive types
const appName: string = 'MyApp';
const version: number = 1.5;
const isProduction: boolean = true;
const nothing: null = null;
const notDefined: undefined = undefined;

// Arrays
const modules: string[] = ['JS', 'TypeScript', 'React Native'];
const scores: Array<number> = [95, 87, 92];

// Tuple
const coordinate: [number, number] = [37.7749, -122.4194];
const apiResponse: [number, string] = [200, 'OK'];

// Enum
enum Theme {
  Light = 'light',
  Dark = 'dark',
  System = 'system',
}

const currentTheme: Theme = Theme.Dark;

// Union types
type Status = 'idle' | 'loading' | 'success' | 'error';
type ID = string | number;

// Literal types
type Platform = 'ios' | 'android' | 'web';
type FontWeight = 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900;
```

---

## Interfaces vs Types

```typescript
// Interface — best for object shapes (extendable)
interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string; // Optional
  readonly createdAt: Date; // Immutable
}

// Type alias — best for unions, intersections, and mapped types
type ApiResponse<T> = {
  data: T;
  error: string | null;
  timestamp: number;
};

// Interface extension
interface AdminUser extends User {
  permissions: string[];
  department: string;
}

// Type intersection
type UserWithPosts = User & {
  posts: Post[];
  postCount: number;
};

// Interface merging (declaration merging)
interface Config {
  apiUrl: string;
}
interface Config {
  timeout: number;
}
// Config now has both apiUrl and timeout
```

:::tip When to Use Which?
- **Interface** — for object shapes that might be extended (API responses, component props)
- **Type** — for unions, intersections, mapped types, and computed types
- In practice, either works for most cases. Teams should pick one convention.
:::

---

## Generics

```typescript
// Generic function
function getFirstItem<T>(items: T[]): T | undefined {
  return items[0];
}

const firstUser = getFirstItem<User>(users); // Type: User | undefined
const firstName = getFirstItem(['Alice', 'Bob']); // Inferred: string | undefined

// Generic interface
interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

type UserResponse = ApiResponse<User>;
type UsersResponse = ApiResponse<User[]>;

// Generic with constraints
interface HasId {
  id: string | number;
}

function findById<T extends HasId>(items: T[], id: T['id']): T | undefined {
  return items.find(item => item.id === id);
}

// Multiple type parameters
function merge<A, B>(obj1: A, obj2: B): A & B {
  return { ...obj1, ...obj2 };
}

// Generic React component
interface ListProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  keyExtractor: (item: T) => string;
}

function GenericList<T>({ items, renderItem, keyExtractor }: ListProps<T>) {
  return (
    <View>
      {items.map((item, index) => (
        <View key={keyExtractor(item)}>{renderItem(item, index)}</View>
      ))}
    </View>
  );
}
```

---

## Type Guards

```typescript
// typeof guard
function formatValue(value: string | number): string {
  if (typeof value === 'string') {
    return value.toUpperCase();
  }
  return value.toFixed(2);
}

// instanceof guard
class NetworkError extends Error {
  statusCode: number;
  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
  }
}

function handleError(error: Error) {
  if (error instanceof NetworkError) {
    console.log(`HTTP ${error.statusCode}: ${error.message}`);
  } else {
    console.log(`Error: ${error.message}`);
  }
}

// in operator guard
interface SuccessResponse { data: User; status: 'success'; }
interface ErrorResponse { error: string; status: 'error'; }
type Response = SuccessResponse | ErrorResponse;

function processResponse(response: Response) {
  if ('data' in response) {
    // TypeScript knows this is SuccessResponse
    console.log(response.data.name);
  } else {
    console.error(response.error);
  }
}

// Custom type guard (type predicate)
function isUser(value: unknown): value is User {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    'name' in value &&
    'email' in value
  );
}

// Discriminated unions (most common in React Native)
type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: string };

function renderState<T>(state: AsyncState<T>) {
  switch (state.status) {
    case 'idle': return null;
    case 'loading': return <ActivityIndicator />;
    case 'success': return <DataView data={state.data} />;
    case 'error': return <ErrorView message={state.error} />;
  }
}
```

---

## Utility Types

```typescript
// Partial — all properties optional
type UpdateUser = Partial<User>;
// { id?: string; name?: string; email?: string; ... }

// Required — all properties required
type CompleteUser = Required<User>;

// Pick — select specific properties
type UserPreview = Pick<User, 'id' | 'name' | 'avatar'>;

// Omit — exclude specific properties
type CreateUserInput = Omit<User, 'id' | 'createdAt'>;

// Record — create object type with specific keys
type UserRoles = Record<string, 'admin' | 'editor' | 'viewer'>;
type StatusColors = Record<Status, string>;

// Readonly — make all properties readonly
type ImmutableUser = Readonly<User>;

// ReturnType — extract return type
type FetchResult = ReturnType<typeof fetchUsers>;

// Parameters — extract parameter types
type FetchParams = Parameters<typeof fetchUser>;

// Extract / Exclude
type SuccessStatus = Extract<Status, 'success'>; // 'success'
type NonLoadingStatus = Exclude<Status, 'loading'>; // 'idle' | 'success' | 'error'

// NonNullable
type DefinitelyString = NonNullable<string | null | undefined>; // string
```

---

## Mapped Types & Conditional Types

```typescript
// Mapped type
type Optional<T> = {
  [K in keyof T]?: T[K];
};

// Conditional type
type IsString<T> = T extends string ? 'yes' : 'no';
type Result = IsString<string>; // 'yes'

// Infer keyword
type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;
type UserData = UnwrapPromise<Promise<User>>; // User

// Template literal types
type EventName = `on${Capitalize<string>}`;
type HttpMethod = `${Uppercase<'get' | 'post' | 'put' | 'delete'>}`;

// Practical: Form validation types
type FormFields = 'name' | 'email' | 'password';
type FormErrors = Record<FormFields, string | undefined>;
type FormTouched = Record<FormFields, boolean>;
```

---

## Key Takeaways

:::info Summary
- Use **interfaces** for object shapes and **types** for unions/intersections
- **Generics** enable reusable, type-safe components and utilities
- **Type guards** (especially discriminated unions) pattern match safely
- **Utility types** (`Partial`, `Pick`, `Omit`, `Record`) reduce boilerplate
- TypeScript catches entire categories of bugs at compile time
:::

## Next Steps

→ Continue to [TypeScript + React](/docs/01-javascript-typescript/typescript-react)
