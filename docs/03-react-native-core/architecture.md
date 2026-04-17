---
sidebar_position: 1
title: Architecture
description: React Native Bridge, JSI, Fabric, Turbo Modules, and the New Architecture
---

# React Native Architecture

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
    <div className="value">Intermediate</div>
  </div>
</div>

## Overview

Understanding React Native's architecture is essential for building performant apps and making informed technical decisions.

---

## Old Architecture (Bridge)

The original React Native architecture uses an asynchronous **Bridge** to communicate between JavaScript and native code.

### Three Threads

| Thread | Responsibility |
|--------|---------------|
| **JS Thread** | Runs JavaScript code via JavaScriptCore (or Hermes) |
| **Native/UI Thread** | Handles native UI rendering and user interactions |
| **Shadow Thread** | Calculates layout using Yoga (Flexbox engine) |

### The Bridge

```
┌─────────────┐     JSON Bridge      ┌──────────────┐
│  JS Thread   │ ◄─────────────────► │ Native Thread │
│  (Hermes)    │   (Asynchronous)     │  (iOS/Android)│
└─────────────┘                       └──────────────┘
```

**Limitations of the Bridge:**
- **Serialization overhead** — all data is serialized to JSON
- **Asynchronous only** — no synchronous calls possible
- **Single-threaded bottleneck** — all communication funnels through one bridge
- **No direct memory sharing** between JS and native

---

## New Architecture

React Native's New Architecture eliminates the Bridge entirely.

### JavaScript Interface (JSI)

JSI allows JavaScript to hold direct references to C++ host objects:

```
┌─────────────┐    Direct C++ calls   ┌──────────────┐
│  JS Thread   │ ◄──────────────────► │ Native Thread │
│  (Hermes)    │   (Synchronous)      │  (iOS/Android)│
└─────────────┘                       └──────────────┘
```

**Benefits:**
- **Synchronous calls** — JS can call native methods synchronously
- **No serialization** — direct memory sharing via C++ objects
- **Lazy loading** — native modules loaded on demand
- **Multiple JS engines** — not tied to JavaScriptCore

### Fabric (New Renderer)

Fabric is the new rendering system that replaces the old UI Manager:

- **Immutable shadow tree** — enables concurrent rendering
- **Synchronous layout** — measure layout on any thread
- **Priority-based rendering** — urgent updates first
- **Better integration** with platform view hierarchy

### Turbo Modules

Turbo Modules replace the old Native Modules system:

```typescript
// Old Native Module (Bridge-based)
import { NativeModules } from 'react-native';
const { DeviceInfo } = NativeModules;
// Always loaded at startup, async communication

// New Turbo Module (JSI-based)
import DeviceInfo from './NativeDeviceInfo';
// Lazy loaded, synchronous when needed
```

**Advantages:**
- **Lazy initialization** — modules loaded only when first accessed
- **Synchronous access** — when needed (e.g., reading dimensions)
- **Type-safe** — auto-generated from TypeScript specs via Codegen
- **Platform-agnostic** — shared C++ implementation possible

### Codegen

Codegen generates native boilerplate from TypeScript type definitions:

```typescript
// TypeSpec file
import type { TurboModule } from 'react-native';
import { TurboModuleRegistry } from 'react-native';

export interface Spec extends TurboModule {
  getDeviceName(): string;
  getBatteryLevel(): Promise<number>;
  setVolume(level: number): void;
}

export default TurboModuleRegistry.getEnforcing<Spec>('DeviceInfo');
```

---

## Expo vs Bare CLI

| Feature | Expo (Managed) | Expo (Dev Build) | Bare CLI |
|---------|---------------|-------------------|----------|
| **Setup** | Instant | Moderate | Complex |
| **Native Code** | No access | Full access | Full access |
| **OTA Updates** | ✅ EAS Update | ✅ EAS Update | Manual |
| **Build Service** | ✅ EAS Build | ✅ EAS Build | Local |
| **Custom Native Modules** | Config plugins | Full support | Full support |
| **Recommended For** | Prototyping, most apps | Production apps | Legacy/custom native |

:::tip Enterprise Recommendation
Start with **Expo** (using development builds) for most projects. It provides the best developer experience while still allowing full native code access. Only use bare CLI if you have very specific native requirements that Expo can't handle.
:::

---

## Hermes Engine

Hermes is Meta's JavaScript engine optimized for React Native:

- **Ahead-of-Time (AOT) compilation** — bytecode compiled at build time
- **Faster startup** — 50-80% improvement in Time to Interactive (TTI)
- **Lower memory usage** — optimized garbage collector
- **Smaller bundle size** — bytecode is more compact than JS source
- **Enabled by default** since React Native 0.70

```javascript
// Check if Hermes is enabled
const isHermes = () => !!global.HermesInternal;
console.log('Using Hermes:', isHermes());
```

---

## Key Takeaways

:::info Summary
- The **New Architecture** (JSI, Fabric, Turbo Modules) eliminates the Bridge
- **JSI** enables synchronous, direct communication between JS and native
- **Fabric** provides concurrent rendering with priority-based updates
- **Turbo Modules** offer lazy-loaded, type-safe native modules
- **Hermes** is the recommended JS engine for production apps
- **Expo** is recommended for most enterprise projects
:::

## Next Steps

→ Continue to [Core Components](/docs/03-react-native-core/core-components)
