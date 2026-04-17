---
title: React Native for Web
sidebar_label: React Native Web
sidebar_position: 4
description: Building cross-platform apps with react-native-web, Expo Web, responsive design, and SSR with Next.js
---

# React Native for Web

<div className="module-info">
  <div className="module-info-item">
    <div className="label">Duration</div>
    <div className="value">3 Hours</div>
  </div>
  <div className="module-info-item">
    <div className="label">Level</div>
    <div className="value">Advanced</div>
  </div>
  <div className="module-info-item">
    <div className="label">Prerequisites</div>
    <div className="value">React Native Core, Web Fundamentals</div>
  </div>
</div>

## What is React Native Web?

React Native Web makes it possible to run React Native components and APIs on the web using `react-dom`. It provides browser implementations of React Native's core components.

```
  React Native Code
         │
    ┌────┴────┐
    ▼         ▼
  Mobile     Web
  (RN)    (react-native-web)
    │         │
  iOS/     Browser
  Android    DOM
```

## Setup with Expo

The easiest way — Expo has built-in web support.

```bash
npx create-expo-app MyApp --template blank-typescript
cd MyApp
npx expo start --web
```

### Expo Router for Web

```typescript
// app/_layout.tsx — works on all platforms
import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack screenOptions={{ headerShown: true }}>
      <Stack.Screen name="index" options={{ title: 'Home' }} />
      <Stack.Screen name="profile" options={{ title: 'Profile' }} />
    </Stack>
  );
}
```

## Manual Setup (Without Expo)

```bash
npm install react-native-web react-dom
npm install --save-dev babel-plugin-react-native-web
```

### Webpack Configuration

```javascript
// webpack.config.js
const path = require('path');

module.exports = {
  resolve: {
    alias: {
      'react-native$': 'react-native-web',
    },
    extensions: ['.web.tsx', '.web.ts', '.web.js', '.tsx', '.ts', '.js'],
  },
  module: {
    rules: [
      {
        test: /\.(ts|tsx|js|jsx)$/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-react', '@babel/preset-typescript'],
            plugins: ['react-native-web'],
          },
        },
      },
    ],
  },
};
```

### Entry Point

```typescript
// index.web.ts
import { AppRegistry } from 'react-native';
import App from './src/App';

AppRegistry.registerComponent('MyApp', () => App);
AppRegistry.runApplication('MyApp', {
  rootTag: document.getElementById('root'),
});
```

## Platform-Specific Files

React Native's module resolution picks the right file by platform:

```
Button.tsx         ← default/shared
Button.native.tsx  ← iOS + Android
Button.web.tsx     ← Web only
Button.ios.tsx     ← iOS only
Button.android.tsx ← Android only
```

### Example: Platform-Specific Component

```typescript
// components/DatePicker/DatePicker.native.tsx
import DateTimePicker from '@react-native-community/datetimepicker';

export function DatePicker({ value, onChange }: DatePickerProps) {
  return (
    <DateTimePicker
      value={value}
      mode="date"
      onChange={(_, date) => date && onChange(date)}
    />
  );
}

// components/DatePicker/DatePicker.web.tsx
export function DatePicker({ value, onChange }: DatePickerProps) {
  return (
    <input
      type="date"
      value={value.toISOString().split('T')[0]}
      onChange={(e) => onChange(new Date(e.target.value))}
      style={{ padding: 12, fontSize: 16, borderRadius: 8, border: '1px solid #E2E8F0' }}
    />
  );
}

// components/DatePicker/index.ts (re-export)
export { DatePicker } from './DatePicker';
```

## Platform Detection

```typescript
import { Platform } from 'react-native';

// Runtime platform check
if (Platform.OS === 'web') {
  // Web-specific code
} else if (Platform.OS === 'ios') {
  // iOS-specific code
} else {
  // Android-specific code
}

// Platform.select
const containerStyle = Platform.select({
  web: { maxWidth: 1200, marginHorizontal: 'auto' },
  default: { flex: 1 },
});
```

## Responsive Design for Web + Mobile

### useWindowDimensions

```typescript
import { useWindowDimensions, Platform } from 'react-native';

type Breakpoint = 'mobile' | 'tablet' | 'desktop';

function useBreakpoint(): Breakpoint {
  const { width } = useWindowDimensions();
  if (width >= 1024) return 'desktop';
  if (width >= 768) return 'tablet';
  return 'mobile';
}

function AppLayout() {
  const breakpoint = useBreakpoint();

  return (
    <View style={styles.container}>
      {breakpoint !== 'mobile' && <Sidebar />}
      <View style={{ flex: 1 }}>
        <MainContent />
      </View>
      {breakpoint === 'desktop' && <RightPanel />}
    </View>
  );
}
```

### Hover States (Web Only)

```typescript
import { Pressable, Platform } from 'react-native';

function HoverCard({ children, onPress }: HoverCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ hovered, pressed }) => [
        styles.card,
        Platform.OS === 'web' && hovered && styles.cardHovered,
        pressed && styles.cardPressed,
      ]}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#FFF',
  },
  cardHovered: {
    backgroundColor: '#F8FAFC',
    // cursor is web-only but doesn't error on native
    ...(Platform.OS === 'web' ? { cursor: 'pointer' } : {}),
  },
  cardPressed: {
    opacity: 0.9,
  },
});
```

## SSR with Next.js

### Setup

```bash
npx create-next-app@latest my-app --typescript
npm install react-native-web
npm install --save-dev babel-plugin-react-native-web
```

### next.config.js

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      'react-native$': 'react-native-web',
    };
    config.resolve.extensions = [
      '.web.js', '.web.jsx', '.web.ts', '.web.tsx',
      ...config.resolve.extensions,
    ];
    return config;
  },
  transpilePackages: [
    'react-native',
    'react-native-web',
    // Add any RN libraries that need transpilation
  ],
};

module.exports = nextConfig;
```

### Using RN Components in Next.js

```typescript
// app/page.tsx
'use client';

import { View, Text, StyleSheet, Pressable } from 'react-native';

export default function HomePage() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome</Text>
      <Text style={styles.subtitle}>Built with React Native Web + Next.js</Text>
      <Pressable style={styles.button} onPress={() => alert('Hello!')}>
        <Text style={styles.buttonText}>Get Started</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 48,
    fontWeight: '800',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 18,
    color: '#64748B',
    marginTop: 8,
  },
  button: {
    marginTop: 32,
    backgroundColor: '#4F46E5',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
```

## Compatible Libraries

| Library | Web Support | Notes |
|---------|-------------|-------|
| **Expo SDK** | Most modules | expo-camera, expo-location via browser APIs |
| **React Navigation** | ✅ | URL-based routing on web |
| **Reanimated** | ✅ | CSS transitions on web |
| **Gesture Handler** | ✅ | Mouse/touch events |
| **AsyncStorage** | ✅ | Uses localStorage |
| **MMKV** | ❌ | Use localStorage on web |
| **Lottie** | ✅ | lottie-react for web |
| **SVG** | ✅ | react-native-svg works on web |

## Web-Specific Optimizations

### SEO & Meta Tags

```typescript
// With Expo Router
import Head from 'expo-router/head';

export default function ProductPage() {
  return (
    <>
      <Head>
        <title>Product Name — Your App</title>
        <meta name="description" content="Product description for SEO" />
        <meta property="og:title" content="Product Name" />
        <meta property="og:image" content="https://yourapp.com/og-image.png" />
      </Head>
      <ProductScreen />
    </>
  );
}
```

### Code Splitting

```typescript
import { lazy, Suspense } from 'react';
import { Platform, ActivityIndicator } from 'react-native';

// Only code-split on web (native bundles everything)
const HeavyChart = Platform.OS === 'web'
  ? lazy(() => import('./HeavyChart'))
  : require('./HeavyChart').default;

function AnalyticsScreen() {
  return (
    <Suspense fallback={<ActivityIndicator />}>
      <HeavyChart data={chartData} />
    </Suspense>
  );
}
```

## Next Steps

- [Monorepo & Code Sharing](/docs/advanced-topics/monorepo-code-sharing) — organizing shared code
- [Performance](/docs/performance/react-performance) — optimizing for all platforms
