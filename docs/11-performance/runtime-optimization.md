---
sidebar_position: 2
title: Runtime Optimization
description: Hermes Engine, bundle size reduction, New Architecture, and app startup
---

# Runtime Optimization

<div className="module-info">
  <div className="module-info-item">
    <div className="label">Module</div>
    <div className="value">11 of 13</div>
  </div>
  <div className="module-info-item">
    <div className="label">Duration</div>
    <div className="value">1 Week</div>
  </div>
  <div className="module-info-item">
    <div className="label">Difficulty</div>
    <div className="value">Advanced</div>
  </div>
</div>

## Hermes Engine

Hermes is the default JavaScript engine for React Native — optimized for mobile:

| Feature | Hermes | JSC |
|---------|--------|-----|
| **Startup** | ~50% faster (bytecode precompilation) | Parses JS at runtime |
| **Memory** | ~30% less | Higher memory usage |
| **TTI** | Significantly faster | Slower |
| **Bundle** | Bytecode (.hbc) | Plain JavaScript |

```json
// app.json (Expo)
{
  "expo": {
    "jsEngine": "hermes"
  }
}
```

---

## Bundle Size Reduction

### Analyze Bundle

```bash
# React Native
npx react-native-bundle-visualizer

# Expo
npx expo export --dump-sourcemap
npx source-map-explorer dist/bundles/ios-*.js
```

### Optimization Techniques

```typescript
// 1. Tree-shakeable imports
import { format } from 'date-fns';        // ✅ Tree-shakes unused functions
import moment from 'moment';               // ❌ Imports entire library

// 2. Lazy loading screens
const ProductDetail = React.lazy(() => import('./screens/ProductDetail'));
// Or with React Navigation
const ProductDetail = React.lazy(
  () => import('./screens/ProductDetail')
);

// 3. Dynamic imports for heavy features
const loadChartLibrary = async () => {
  const { LineChart } = await import('react-native-chart-kit');
  return LineChart;
};

// 4. Replace heavy libraries
// ❌ moment.js (~300kB) → ✅ date-fns (~30kB)
// ❌ lodash (~70kB) → ✅ lodash-es (tree-shakeable)
// ❌ axios (~30kB) → ✅ ky (~3kB) for simple needs
```

---

## New Architecture Migration

```typescript
// Enable in app.json (Expo SDK 51+)
{
  "expo": {
    "newArchEnabled": true
  }
}

// Or in react-native.config.js (bare RN)
module.exports = {
  project: {
    android: { newArchEnabled: true },
    ios: { newArchEnabled: true },
  },
};
```

### New Architecture Benefits

| Component | Old Architecture | New Architecture |
|-----------|-----------------|-----------------|
| **Communication** | JSON Bridge (async) | JSI (sync, direct) |
| **Rendering** | Paper | Fabric (concurrent) |
| **Native Modules** | Bridge Modules | Turbo Modules (lazy) |
| **Type Safety** | Manual | Codegen |

---

## App Startup Optimization

```typescript
// 1. Minimize root component work
const App = () => {
  // Don't do heavy computation here
  return <NavigationContainer>{/* ... */}</NavigationContainer>;
};

// 2. Defer non-critical initialization
useEffect(() => {
  // Run after first render
  InteractionManager.runAfterInteractions(() => {
    analytics.init();
    crashlytics.init();
    remoteConfig.fetch();
  });
}, []);

// 3. Use splash screen to hide loading
import * as SplashScreen from 'expo-splash-screen';

SplashScreen.preventAutoHideAsync();

const App = () => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const prepare = async () => {
      await loadFonts();
      await loadInitialData();
      setReady(true);
      await SplashScreen.hideAsync();
    };
    prepare();
  }, []);

  if (!ready) return null;
  return <RootNavigator />;
};
```

---

## Profiling & Monitoring

```typescript
// React DevTools Profiler
// Performance monitor (shake device → Performance Monitor)

// Flipper for detailed debugging
// - Network inspector
// - Layout inspector
// - Hermes debugger
// - Performance graphs

// Monitor JS FPS
import { PerformanceObserver } from 'react-native-performance';
```

---

## Key Takeaways

:::info Summary
- **Hermes** is enabled by default — gives 50% faster startup
- Analyze and reduce bundle size with bundle visualizer
- **New Architecture** (JSI/Fabric/Turbo) gives 2-3x performance improvement
- Defer non-critical work with `InteractionManager.runAfterInteractions`
- Use splash screen to hide initialization delay
:::

## Next Steps

→ Continue to [Module 12: Publishing & Deployment](/docs/12-publishing-deployment/app-publishing)
