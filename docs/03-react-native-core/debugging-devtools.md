---
title: Debugging & Developer Tools
sidebar_label: Debugging & DevTools
sidebar_position: 7
description: Comprehensive guide to debugging React Native apps with Flipper, React DevTools, Reactotron, and Hermes
---

# Debugging & Developer Tools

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
    <div className="value">React Native Core</div>
  </div>
</div>

## React Native Dev Menu

Access the dev menu on your device/simulator:

| Platform | Action |
|----------|--------|
| **iOS Simulator** | `Cmd + D` |
| **Android Emulator** | `Cmd + M` (macOS) / `Ctrl + M` (Windows) |
| **Physical Device** | Shake the device |
| **Expo** | Press `m` in the terminal |

### Key Dev Menu Options

- **Reload** — reload the JS bundle
- **Debug with Chrome** — open Chrome DevTools (legacy bridge)
- **Open React DevTools** — component tree inspector
- **Toggle Inspector** — tap-to-inspect UI elements
- **Performance Monitor** — FPS, RAM, UI/JS thread stats
- **Fast Refresh** — enabled by default, hot-reloads on save

## React DevTools

```bash
# Install standalone React DevTools
npm install -g react-devtools

# Launch in a separate terminal
react-devtools
```

### What You Can Do

- **Component Tree** — inspect component hierarchy, props, state, hooks
- **Profiler** — record renders, identify unnecessary re-renders
- **Search** — find components by name
- **Highlight Updates** — visualize which components re-render

### Profiler Workflow

1. Open React DevTools → Profiler tab
2. Click **Record**
3. Interact with your app
4. Click **Stop**
5. Analyze:
   - **Flamegraph** — shows render tree with timing
   - **Ranked** — components sorted by render time
   - **Why did this render?** — enable in settings

## Flipper

Flipper is Meta's desktop debugging platform for React Native.

```bash
# Install Flipper desktop app
# Download from https://fbflipper.com/

# For React Native 0.73+, install the Flipper plugin
npm install react-native-flipper
```

### Built-in Plugins

| Plugin | Purpose |
|--------|---------|
| **Layout Inspector** | Visual hierarchy, style editing |
| **Network** | HTTP request/response inspection |
| **Databases** | SQLite, AsyncStorage viewer |
| **Images** | Image cache debugging |
| **Shared Preferences** | View/edit stored preferences |
| **Crash Reporter** | Native crash logs |
| **React DevTools** | Embedded component inspector |
| **Hermes Debugger** | Breakpoints, step-through debugging |

### Network Debugging with Flipper

```typescript
// Flipper automatically intercepts fetch/XMLHttpRequest
// For custom network clients, add the Flipper network plugin:

import { addPlugin } from 'react-native-flipper';

// Custom logging
if (__DEV__) {
  addPlugin({
    getId: () => 'custom-logger',
    onConnect: (connection) => {
      connection.send('log', { message: 'App started' });
    },
    onDisconnect: () => {},
  });
}
```

## Reactotron

An alternative to Flipper with excellent Redux/state management debugging.

```bash
npm install --save-dev reactotron-react-native
# Optional plugins:
npm install --save-dev reactotron-redux reactotron-apisauce
```

### Configuration

```typescript
// ReactotronConfig.ts
import Reactotron from 'reactotron-react-native';
import { reactotronRedux } from 'reactotron-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';

const reactotron = Reactotron
  .setAsyncStorageHandler(AsyncStorage)
  .configure({ name: 'MyApp' })
  .useReactNative({
    asyncStorage: true,    // AsyncStorage viewer
    networking: {           // Network request logging
      ignoreUrls: /symbolicate/,
    },
    editor: true,           // Open in VS Code on tap
    errors: { veto: () => false },
    overlay: true,          // Inspect UI overlay
  })
  .use(reactotronRedux())  // Redux state viewer
  .connect();

// Patch console.log to Reactotron in dev
if (__DEV__) {
  console.tron = reactotron;
}

export default reactotron;
```

### Usage

```typescript
// Custom logging
console.tron?.log('User logged in', { userId: '123' });
console.tron?.warn('Slow API response', { duration: 3200 });
console.tron?.error('Payment failed', error);

// Display in Reactotron timeline
console.tron?.display({
  name: 'API CALL',
  value: { endpoint: '/users', method: 'GET', status: 200 },
  preview: 'GET /users → 200',
  important: true,
});

// Benchmark code
const benchmark = console.tron?.benchmark('Heavy computation');
// ... expensive operation
benchmark?.stop();
```

## Hermes Debugger

Hermes is React Native's default JavaScript engine (since RN 0.70).

### Chrome DevTools Protocol (CDP)

```bash
# Open Chrome and navigate to:
chrome://inspect

# Or use the Hermes debugger directly:
# Dev menu → "Open Debugger" (RN 0.73+)
```

### Breakpoints & Step-Through Debugging

```typescript
// Programmatic breakpoint
debugger; // Pauses execution when debugger is attached

// Conditional logging without stopping
function processOrder(order: Order) {
  // Add logpoints in Chrome DevTools instead of console.log
  if (__DEV__ && order.total > 1000) {
    console.log('[DEBUG] High-value order:', order.id, order.total);
  }
  // ... processing logic
}
```

### Hermes Profiling

```bash
# Generate a Hermes CPU profile
npx react-native profile-hermes

# This creates a Chrome-compatible .cpuprofile file
# Open in Chrome DevTools → Performance tab → Load profile
```

## LogBox Configuration

```typescript
import { LogBox } from 'react-native';

// Ignore specific warnings (use sparingly)
LogBox.ignoreLogs([
  'ViewPropTypes will be removed',
  'Non-serializable values were found in the navigation state',
]);

// Ignore all logs (never in production!)
if (__DEV__) {
  // LogBox.ignoreAllLogs(); // Uncomment only when needed
}
```

## Source Maps

```typescript
// Ensure source maps are generated for production debugging
// In metro.config.js:
module.exports = {
  transformer: {
    minifierConfig: {
      compress: {
        drop_console: true, // Remove console.log in production
      },
    },
  },
};

// Upload source maps to Sentry for crash reporting
// npx sentry-cli react-native appcenter \
//   --source-map main.jsbundle.map \
//   --bundle main.jsbundle
```

## Performance Monitoring in Dev

```typescript
// Track component render time
function useRenderTimer(componentName: string) {
  const renderCount = useRef(0);
  const startTime = useRef(performance.now());

  useEffect(() => {
    renderCount.current++;
    const duration = performance.now() - startTime.current;
    
    if (__DEV__ && duration > 16) { // More than one frame (60fps)
      console.warn(
        `[Perf] ${componentName} render #${renderCount.current}: ${duration.toFixed(1)}ms`
      );
    }
    
    startTime.current = performance.now();
  });
}

// Usage
function ExpensiveList() {
  useRenderTimer('ExpensiveList');
  // ...
}
```

## Debugging Checklist

| Issue | Tool | Action |
|-------|------|--------|
| Component not rendering | React DevTools | Check props/state in tree |
| Layout broken | Flipper Layout Inspector | Inspect flexbox, margins, padding |
| API calls failing | Flipper Network / Reactotron | Check request/response |
| State not updating | Reactotron / Redux DevTools | Trace actions and state changes |
| Memory leak | Chrome DevTools / Hermes | Take heap snapshots |
| Slow renders | React DevTools Profiler | Profile and find bottlenecks |
| Native crash | Flipper Crash Reporter | Read native stack trace |
| JS exception | LogBox / Sentry | Check error boundary |

## Next Steps

- [Accessibility](/docs/react-native-core/accessibility) — debugging accessibility issues
- [React Performance](/docs/performance/react-performance) — optimizing what you find
