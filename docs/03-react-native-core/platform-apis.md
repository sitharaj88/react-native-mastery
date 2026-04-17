---
sidebar_position: 4
title: Platform APIs
description: Platform APIs, SafeAreaView, debugging tools, and development workflow
---

# Platform APIs & Debugging

<div className="module-info">
  <div className="module-info-item">
    <div className="label">Module</div>
    <div className="value">3 of 13</div>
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

## Platform API

```tsx
import { Platform } from 'react-native';

// Check platform
if (Platform.OS === 'ios') {
  // iOS-specific code
} else if (Platform.OS === 'android') {
  // Android-specific code
}

// Platform version
const isAndroid13Plus = Platform.OS === 'android' && Platform.Version >= 33;
const isIOS16Plus = Platform.OS === 'ios' && parseInt(Platform.Version, 10) >= 16;

// Platform.select
const platformStyles = Platform.select({
  ios: { fontFamily: 'San Francisco' },
  android: { fontFamily: 'Roboto' },
  default: { fontFamily: 'System' },
});
```

## SafeAreaView

```tsx
import { SafeAreaView } from 'react-native-safe-area-context';

// Recommended: use react-native-safe-area-context (not RN's built-in)
const Screen: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
    {children}
  </SafeAreaView>
);

// With useSafeAreaInsets for custom control
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const CustomHeader = () => {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ paddingTop: insets.top, paddingHorizontal: 16 }}>
      <Text style={styles.headerTitle}>My App</Text>
    </View>
  );
};
```

## StatusBar

```tsx
import { StatusBar } from 'react-native';

<StatusBar barStyle="dark-content" backgroundColor="#fff" translucent={false} />
// Or per-screen with Expo
import { StatusBar } from 'expo-status-bar';
<StatusBar style="auto" />
```

---

## Debugging Tools

### React Native Debugger

```bash
# Flipper (Meta's debugging tool)
# Comes with React DevTools, Network Inspector, Layout Inspector

# React DevTools standalone
npx react-devtools

# Expo Developer Tools
npx expo start
# Press 'j' to open debugger
```

### Console & Logging

```typescript
// Development-only logging
if (__DEV__) {
  console.log('Debug:', data);
  console.warn('Warning:', message);
  console.error('Error:', error);
}

// Structured logging for production
const logger = {
  info: (message: string, data?: unknown) => {
    if (__DEV__) console.log(`[INFO] ${message}`, data);
    // In production, send to logging service
  },
  error: (message: string, error?: Error) => {
    if (__DEV__) console.error(`[ERROR] ${message}`, error);
    // Sentry, Crashlytics, etc.
  },
};
```

---

## Hot Reload & Fast Refresh

React Native's **Fast Refresh** provides near-instant feedback:

- **Preserves state** when editing a component's render output
- **Resets state** when editing hooks or adding new hooks
- **Full reload** when editing non-component files
- Works with **functional components** (class components do full reload)

```bash
# Toggle Fast Refresh
# iOS: Cmd+D → Enable Fast Refresh
# Android: Cmd+M → Enable Fast Refresh
# Expo: Enabled by default
```

:::tip Development Workflow
1. Use **Expo Go** for rapid prototyping
2. Switch to **Development Build** when you need native modules
3. Use **Flipper** for network inspection and layout debugging
4. Enable **Hermes** for production-like performance during dev
:::

---

## Dimensions & Window

```tsx
import { Dimensions, useWindowDimensions } from 'react-native';

// Hook-based (recommended — updates on rotation)
const ResponsiveComponent = () => {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const isTablet = width >= 768;

  return (
    <View style={{ flexDirection: isLandscape ? 'row' : 'column' }}>
      <View style={{ width: isTablet ? width * 0.3 : width }}>
        <SideMenu />
      </View>
      <View style={{ flex: 1 }}>
        <MainContent />
      </View>
    </View>
  );
};

// Static (doesn't update on rotation)
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
```

---

## Key Takeaways

:::info Summary
- Use `Platform.OS` and `Platform.select` for platform-specific behavior
- Use `react-native-safe-area-context` (not the built-in SafeAreaView)
- **Fast Refresh** preserves state for rapid iteration
- Use `useWindowDimensions` for responsive layouts
- Structure logging for both development and production
:::

## Next Steps

→ Continue to [Module 4: Navigation & Routing](/docs/04-navigation-routing/react-navigation)
