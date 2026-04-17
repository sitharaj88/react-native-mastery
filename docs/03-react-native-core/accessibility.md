---
title: Accessibility (a11y)
sidebar_label: Accessibility
sidebar_position: 8
description: Building inclusive React Native apps with VoiceOver, TalkBack, WCAG compliance, and accessibility best practices
---

# Accessibility (a11y)

<div className="module-info">
  <div className="module-info-item">
    <div className="label">Duration</div>
    <div className="value">3 Hours</div>
  </div>
  <div className="module-info-item">
    <div className="label">Level</div>
    <div className="value">Intermediate</div>
  </div>
  <div className="module-info-item">
    <div className="label">Prerequisites</div>
    <div className="value">Core Components</div>
  </div>
</div>

## Why Accessibility Matters

- **Legal compliance** — ADA, WCAG 2.1, EU Accessibility Act
- **Market reach** — 15%+ of users have some form of disability
- **Better UX for everyone** — captions, labels, and focus management improve all experiences
- **App Store requirements** — Apple and Google enforce baseline accessibility

## Core Accessibility Props

### accessibilityLabel

What the screen reader announces when an element is focused.

```typescript
// ❌ Screen reader says: "Button"
<Pressable onPress={onSave}>
  <Image source={saveIcon} />
</Pressable>

// ✅ Screen reader says: "Save document"
<Pressable
  onPress={onSave}
  accessibilityLabel="Save document"
>
  <Image source={saveIcon} />
</Pressable>
```

### accessibilityRole

Tells the screen reader what kind of element this is.

```typescript
<Pressable accessibilityRole="button" onPress={onSubmit}>
  <Text>Submit</Text>
</Pressable>

<TextInput accessibilityRole="search" placeholder="Search products..." />

<View accessibilityRole="header">
  <Text style={styles.heading}>Order Summary</Text>
</View>

<Switch
  accessibilityRole="switch"
  accessibilityLabel="Enable notifications"
  value={isEnabled}
  onValueChange={setIsEnabled}
/>
```

Common roles: `button`, `link`, `header`, `search`, `image`, `text`, `switch`, `checkbox`, `radio`, `tab`, `alert`, `menu`, `progressbar`, `timer`.

### accessibilityState

Conveys the current state of an interactive element.

```typescript
<Pressable
  accessibilityRole="button"
  accessibilityState={{
    disabled: isLoading,
    busy: isLoading,
  }}
  onPress={onSubmit}
>
  <Text>{isLoading ? 'Submitting...' : 'Submit'}</Text>
</Pressable>

<Pressable
  accessibilityRole="checkbox"
  accessibilityState={{ checked: isChecked }}
  accessibilityLabel="Accept terms and conditions"
  onPress={() => setIsChecked(!isChecked)}
>
  <CheckboxIcon checked={isChecked} />
  <Text>I accept the terms</Text>
</Pressable>
```

States: `disabled`, `selected`, `checked` (`true | false | 'mixed'`), `busy`, `expanded`.

### accessibilityHint

Provides additional context about what happens when the user performs an action.

```typescript
<Pressable
  accessibilityLabel="Delete item"
  accessibilityHint="Removes this item from your cart permanently"
  onPress={onDelete}
>
  <TrashIcon />
</Pressable>
```

### accessibilityValue

For elements with a current value (sliders, progress bars).

```typescript
<Slider
  accessibilityLabel="Volume"
  accessibilityValue={{
    min: 0,
    max: 100,
    now: volume,
    text: `${volume} percent`,
  }}
  value={volume}
  onValueChange={setVolume}
/>
```

## Grouping & Focus Order

### accessible Prop (Grouping)

```typescript
// Group related elements into a single focusable unit
<View
  accessible={true}
  accessibilityLabel={`${product.name}, ${product.price}, ${product.rating} stars`}
>
  <Text>{product.name}</Text>
  <Text>{product.price}</Text>
  <StarRating value={product.rating} />
</View>
```

### importantForAccessibility (Android)

```typescript
// Hide decorative elements from screen readers
<Image
  source={decorativeBg}
  importantForAccessibility="no-hide-descendants"
/>

// Mark important elements
<Text importantForAccessibility="yes">
  Critical error: Payment failed
</Text>
```

### accessibilityElementsHidden (iOS)

```typescript
// Hide from VoiceOver on iOS
<View accessibilityElementsHidden={true}>
  <AnimatedBackground />
</View>
```

## Live Regions & Announcements

### accessibilityLiveRegion (Android)

```typescript
// Announce changes dynamically
<Text
  accessibilityLiveRegion="polite"  // or "assertive"
  accessibilityRole="alert"
>
  {errorMessage}
</Text>
```

### AccessibilityInfo API

```typescript
import { AccessibilityInfo, Platform } from 'react-native';

// Announce to screen reader
AccessibilityInfo.announceForAccessibility('Item added to cart');

// Check if screen reader is active
const [screenReaderActive, setScreenReaderActive] = useState(false);

useEffect(() => {
  const listener = AccessibilityInfo.addEventListener(
    'screenReaderChanged',
    setScreenReaderActive,
  );
  AccessibilityInfo.isScreenReaderEnabled().then(setScreenReaderActive);
  
  return () => listener.remove();
}, []);

// Conditionally render for screen reader users
{screenReaderActive && (
  <Text accessibilityRole="summary">
    Your cart has 3 items totaling $45.99
  </Text>
)}
```

### Focus Management

```typescript
import { findNodeHandle, AccessibilityInfo } from 'react-native';

function ModalScreen() {
  const titleRef = useRef<Text>(null);

  useEffect(() => {
    // Move focus to modal title when it opens
    const node = findNodeHandle(titleRef.current);
    if (node) {
      AccessibilityInfo.setAccessibilityFocus(node);
    }
  }, []);

  return (
    <View accessibilityViewIsModal={true}>
      <Text ref={titleRef} accessibilityRole="header">
        Confirm Purchase
      </Text>
      {/* Modal content */}
    </View>
  );
}
```

## Testing Accessibility

### VoiceOver (iOS)

1. **Enable**: Settings → Accessibility → VoiceOver → On
2. **Navigate**: Swipe left/right to move between elements
3. **Activate**: Double-tap to press
4. **Rotor**: Two-finger rotate to access headings, links, form controls
5. **Shortcut**: Triple-click side button to toggle

### TalkBack (Android)

1. **Enable**: Settings → Accessibility → TalkBack → On
2. **Navigate**: Swipe left/right
3. **Activate**: Double-tap
4. **Menu**: Swipe up then right for TalkBack menu

### Accessibility Inspector (Xcode)

```bash
# Open Xcode → Window → Accessibility Inspector
# Point to your iOS simulator to inspect a11y properties
```

### Automated Testing

```typescript
import { render, screen } from '@testing-library/react-native';

test('login button has correct accessibility', () => {
  render(<LoginScreen />);
  
  const button = screen.getByRole('button', { name: 'Sign In' });
  expect(button).toBeTruthy();
  expect(button).not.toBeDisabled();
  
  const emailInput = screen.getByLabelText('Email Address');
  expect(emailInput).toBeTruthy();
});

// Test that error messages are announced
test('shows validation error accessibly', async () => {
  render(<LoginScreen />);
  
  fireEvent.press(screen.getByRole('button', { name: 'Sign In' }));
  
  const error = await screen.findByRole('alert');
  expect(error).toHaveTextContent('Email is required');
});
```

## Accessible Component Patterns

### Accessible Card

```typescript
function ProductCard({ product, onPress }: ProductCardProps) {
  return (
    <Pressable
      accessible={true}
      accessibilityRole="button"
      accessibilityLabel={`${product.name}, ${formatCurrency(product.price)}`}
      accessibilityHint="Opens product details"
      onPress={() => onPress(product.id)}
      style={styles.card}
    >
      <Image
        source={{ uri: product.image }}
        style={styles.image}
        accessibilityLabel={product.imageAlt}
      />
      <View>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>{formatCurrency(product.price)}</Text>
      </View>
    </Pressable>
  );
}
```

### Accessible Tab Bar

```typescript
function TabBar({ tabs, activeIndex, onChange }: TabBarProps) {
  return (
    <View accessibilityRole="tablist" style={styles.tabBar}>
      {tabs.map((tab, index) => (
        <Pressable
          key={tab.id}
          accessibilityRole="tab"
          accessibilityState={{ selected: index === activeIndex }}
          accessibilityLabel={tab.label}
          onPress={() => onChange(index)}
          style={[styles.tab, index === activeIndex && styles.tabActive]}
        >
          <tab.Icon color={index === activeIndex ? '#4F46E5' : '#64748B'} />
          <Text style={index === activeIndex ? styles.tabTextActive : styles.tabText}>
            {tab.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
```

## WCAG Checklist for Mobile

| Criterion | Level | Guideline |
|-----------|-------|-----------|
| Text alternatives | A | All images have `accessibilityLabel` |
| Color contrast | AA | 4.5:1 for text, 3:1 for large text |
| Touch target | AA | Minimum 44×44pt tap targets |
| Focus visible | AA | Focused elements have visible indicator |
| Orientation | AA | Support portrait and landscape |
| Text spacing | AA | Respect system font size settings |
| Reflow | AA | Content reflows at larger text sizes |
| Non-text contrast | AA | 3:1 for UI components and graphics |

## Next Steps

- [State Management](/docs/state-management/local-global-state) — managing accessible app state
- [Navigation](/docs/navigation-routing/react-navigation) — accessible navigation patterns
