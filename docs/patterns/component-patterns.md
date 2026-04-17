---
sidebar_position: 3
title: Component Patterns
description: Reusable component patterns, render props, HOCs, and design system foundations
---

# Component Patterns

## Polymorphic Components

```tsx
type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onPress: () => void;
  children: React.ReactNode;
}

const Button = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  onPress,
  children,
}: ButtonProps) => {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        styles[`size_${size}`],
        pressed && styles.pressed,
        isDisabled && styles.disabled,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? '#fff' : '#6C63FF'} />
      ) : (
        <>
          {leftIcon}
          <Text style={[styles.text, styles[`text_${variant}`], styles[`text_${size}`]]}>
            {children}
          </Text>
          {rightIcon}
        </>
      )}
    </Pressable>
  );
};
```

---

## Render Props Pattern

```tsx
interface DataFetcherProps<T> {
  url: string;
  children: (state: {
    data: T | null;
    loading: boolean;
    error: Error | null;
    refetch: () => void;
  }) => React.ReactNode;
}

function DataFetcher<T>({ url, children }: DataFetcherProps<T>) {
  const { data, isLoading, error, refetch } = useQuery<T>({
    queryKey: [url],
    queryFn: () => fetch(url).then(res => res.json()),
  });

  return <>{children({ data: data ?? null, loading: isLoading, error, refetch })}</>;
}

// Usage
<DataFetcher<Product[]> url="/api/products">
  {({ data, loading, error }) => {
    if (loading) return <Skeleton />;
    if (error) return <ErrorView error={error} />;
    return <ProductList products={data!} />;
  }}
</DataFetcher>
```

---

## Higher-Order Components (HOC)

```tsx
// withAuth HOC — protect screens
function withAuth<P extends object>(WrappedComponent: React.ComponentType<P>) {
  return function AuthenticatedComponent(props: P) {
    const { isAuthenticated, isLoading } = useAuth();

    if (isLoading) return <SplashScreen />;
    if (!isAuthenticated) return <Redirect to="/login" />;

    return <WrappedComponent {...props} />;
  };
}

// Usage
const ProtectedDashboard = withAuth(DashboardScreen);

// withErrorBoundary HOC
function withErrorBoundary<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  FallbackComponent: React.ComponentType<{ error: Error }>
) {
  return function BoundaryComponent(props: P) {
    return (
      <ErrorBoundary fallback={(error) => <FallbackComponent error={error} />}>
        <WrappedComponent {...props} />
      </ErrorBoundary>
    );
  };
}
```

---

## Design System Tokens

```typescript
// theme/tokens.ts
export const colors = {
  primary: { 50: '#EEF2FF', 500: '#6C63FF', 600: '#5B54E0', 900: '#2D2A7C' },
  secondary: { 50: '#E0FFF9', 500: '#4ECDC4', 900: '#1A6B65' },
  neutral: { 0: '#FFFFFF', 100: '#F5F5F5', 500: '#9E9E9E', 900: '#212121' },
  semantic: { success: '#22C55E', warning: '#F59E0B', error: '#EF4444', info: '#3B82F6' },
} as const;

export const spacing = {
  xs: 4, sm: 8, md: 16, lg: 24, xl: 32, '2xl': 48,
} as const;

export const typography = {
  h1: { fontSize: 32, fontWeight: '700' as const, lineHeight: 40 },
  h2: { fontSize: 24, fontWeight: '600' as const, lineHeight: 32 },
  body: { fontSize: 16, fontWeight: '400' as const, lineHeight: 24 },
  caption: { fontSize: 12, fontWeight: '400' as const, lineHeight: 16 },
} as const;

export const borderRadius = {
  sm: 4, md: 8, lg: 12, xl: 16, full: 9999,
} as const;

// Usage
const styles = StyleSheet.create({
  card: {
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.neutral[0],
  },
  title: {
    ...typography.h2,
    color: colors.neutral[900],
  },
});
```

---

## Error Boundary

```tsx
class ErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback?: React.ReactNode },
  { hasError: boolean; error: Error | null }
> {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    Sentry.captureException(error, { extra: { componentStack: errorInfo.componentStack } });
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? (
        <View style={styles.errorContainer}>
          <Text>Something went wrong</Text>
          <Button onPress={() => this.setState({ hasError: false })}>Try Again</Button>
        </View>
      );
    }
    return this.props.children;
  }
}
```

---

## Key Takeaways

:::info Summary
- **Polymorphic components** handle multiple variants via props
- **Render props** for flexible data/logic sharing
- **HOCs** for cross-cutting concerns (auth, error boundaries)
- **Design tokens** ensure visual consistency across the app
- **Error Boundaries** catch rendering errors gracefully
:::

→ Return to the [Curriculum Overview](/docs/intro)
