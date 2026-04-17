---
sidebar_position: 1
title: Unit & E2E Testing
description: Jest, React Native Testing Library, Detox, and Maestro E2E testing
---

# Testing

<div className="module-info">
  <div className="module-info-item">
    <div className="label">Module</div>
    <div className="value">10 of 13</div>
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

## Testing Pyramid

```
          ┌─────────┐
          │  E2E    │  ← Few (Detox/Maestro)
         ┌┴─────────┴┐
         │Integration │  ← Some (RNTL)
        ┌┴────────────┴┐
        │  Unit Tests   │  ← Many (Jest)
        └───────────────┘
```

---

## Jest — Unit Testing

```typescript
// utils/formatPrice.ts
export const formatPrice = (cents: number, currency = 'USD'): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(cents / 100);
};

// utils/__tests__/formatPrice.test.ts
import { formatPrice } from '../formatPrice';

describe('formatPrice', () => {
  it('formats cents to dollar string', () => {
    expect(formatPrice(1999)).toBe('$19.99');
  });

  it('handles zero', () => {
    expect(formatPrice(0)).toBe('$0.00');
  });

  it('supports different currencies', () => {
    expect(formatPrice(1999, 'EUR')).toContain('€');
  });
});
```

### Testing Hooks

```typescript
import { renderHook, act } from '@testing-library/react-native';
import { useCounter } from '../useCounter';

describe('useCounter', () => {
  it('starts with initial value', () => {
    const { result } = renderHook(() => useCounter(10));
    expect(result.current.count).toBe(10);
  });

  it('increments correctly', () => {
    const { result } = renderHook(() => useCounter(0));
    act(() => result.current.increment());
    expect(result.current.count).toBe(1);
  });
});
```

---

## React Native Testing Library (RNTL)

```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react-native';
import { LoginScreen } from '../LoginScreen';

describe('LoginScreen', () => {
  const mockLogin = jest.fn();

  it('renders email and password inputs', () => {
    render(<LoginScreen onLogin={mockLogin} />);

    expect(screen.getByPlaceholderText('Email')).toBeTruthy();
    expect(screen.getByPlaceholderText('Password')).toBeTruthy();
    expect(screen.getByText('Sign In')).toBeTruthy();
  });

  it('shows validation errors for empty fields', async () => {
    render(<LoginScreen onLogin={mockLogin} />);

    fireEvent.press(screen.getByText('Sign In'));

    await waitFor(() => {
      expect(screen.getByText('Email is required')).toBeTruthy();
    });
  });

  it('calls onLogin with valid credentials', async () => {
    render(<LoginScreen onLogin={mockLogin} />);

    fireEvent.changeText(screen.getByPlaceholderText('Email'), 'user@test.com');
    fireEvent.changeText(screen.getByPlaceholderText('Password'), 'password123');
    fireEvent.press(screen.getByText('Sign In'));

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith('user@test.com', 'password123');
    });
  });

  it('shows loading state during submission', async () => {
    mockLogin.mockImplementation(() => new Promise(resolve => setTimeout(resolve, 1000)));
    render(<LoginScreen onLogin={mockLogin} />);

    fireEvent.changeText(screen.getByPlaceholderText('Email'), 'user@test.com');
    fireEvent.changeText(screen.getByPlaceholderText('Password'), 'password123');
    fireEvent.press(screen.getByText('Sign In'));

    expect(screen.getByTestId('loading-indicator')).toBeTruthy();
  });
});
```

### Snapshot Testing

```typescript
import { render } from '@testing-library/react-native';
import { ProductCard } from '../ProductCard';

it('matches snapshot', () => {
  const tree = render(
    <ProductCard
      product={{ id: '1', name: 'Test Product', price: 1999, image: 'test.jpg' }}
    />
  );
  expect(tree.toJSON()).toMatchSnapshot();
});
```

---

## Detox — E2E Testing

```bash
npm install --save-dev detox
```

```typescript
// e2e/login.test.ts
describe('Login Flow', () => {
  beforeAll(async () => {
    await device.launchApp();
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  it('should login with valid credentials', async () => {
    await element(by.id('email-input')).typeText('user@test.com');
    await element(by.id('password-input')).typeText('password123');
    await element(by.id('login-button')).tap();

    await waitFor(element(by.text('Welcome')))
      .toBeVisible()
      .withTimeout(5000);
  });

  it('should show error for invalid credentials', async () => {
    await element(by.id('email-input')).typeText('wrong@test.com');
    await element(by.id('password-input')).typeText('wrongpass');
    await element(by.id('login-button')).tap();

    await expect(element(by.text('Invalid credentials'))).toBeVisible();
  });
});
```

---

## Maestro — Simple E2E Testing

```yaml
# e2e/login.yaml
appId: com.myapp
---
- launchApp
- tapOn: "Email"
- inputText: "user@test.com"
- tapOn: "Password"
- inputText: "password123"
- tapOn: "Sign In"
- assertVisible: "Welcome"

# Run with:
# maestro test e2e/login.yaml
```

:::tip Maestro Advantages
- **No build configuration** — works with any app
- **YAML-based** — non-developers can write tests
- **Visual testing** — screenshot comparisons
- **Cloud execution** — Maestro Cloud for CI/CD
:::

---

## Key Takeaways

:::info Summary
- **Jest** for unit tests (utilities, hooks, reducers)
- **RNTL** for component integration tests (render + interact + assert)
- **Detox** for native E2E tests (runs on real simulators/devices)
- **Maestro** for simple, fast E2E tests (YAML-based, no config)
- Follow the testing pyramid: many unit → some integration → few E2E
:::

## Next Steps

→ Continue to [Quality Tooling](/docs/10-testing-qa/quality-tooling)
