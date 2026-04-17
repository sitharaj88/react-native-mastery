---
sidebar_position: 1
title: New Architecture Deep Dive
description: JSI, Fabric, Turbo Modules, Codegen, and Expo Modules API
---

# New Architecture Deep Dive

<div className="module-info">
  <div className="module-info-item">
    <div className="label">Module</div>
    <div className="value">13 of 13</div>
  </div>
  <div className="module-info-item">
    <div className="label">Duration</div>
    <div className="value">1 Week</div>
  </div>
  <div className="module-info-item">
    <div className="label">Difficulty</div>
    <div className="value">Expert</div>
  </div>
</div>

## Architecture Evolution

```
Old Architecture:
  JS Thread ←→ [JSON Bridge (async)] ←→ Native Thread

New Architecture:
  JS Thread ←→ [JSI (sync, direct)] ←→ Native Thread
                      ↕
              [Shared C++ Layer]
```

---

## JavaScript Interface (JSI)

JSI replaces the asynchronous JSON Bridge with **synchronous, direct** native calls:

```
Old Bridge:
  JS → serialize to JSON → Bridge queue → deserialize → Native
  Native → serialize to JSON → Bridge queue → deserialize → JS

JSI:
  JS → direct C++ call → Native (synchronous!)
```

### Key Benefits

| Feature | Bridge | JSI |
|---------|--------|-----|
| **Communication** | Async JSON serialization | Sync direct calls |
| **Performance** | ~10ms per call | ~0.01ms per call |
| **Data Sharing** | Copy (serialize/deserialize) | Shared memory |
| **Type Safety** | Runtime checks | Compile-time (Codegen) |

---

## Fabric Renderer

The new rendering system supporting concurrent features:

```
Old (Paper):
  JS renders → Bridge → Shadow Tree → Main Thread layout → Native views

New (Fabric):
  JS renders → JSI → Shared Shadow Tree (C++) → Native views
  Supports: Concurrent rendering, Suspense, priority-based updates
```

### Concurrent Features

```tsx
// Suspense for data fetching
const ProductDetail = () => (
  <Suspense fallback={<SkeletonLoader />}>
    <ProductInfo />
    <Suspense fallback={<ReviewsSkeleton />}>
      <ProductReviews />
    </Suspense>
  </Suspense>
);

// useTransition for non-blocking updates
const SearchScreen = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isPending, startTransition] = useTransition();

  const handleSearch = (text: string) => {
    setQuery(text); // Urgent update
    startTransition(() => {
      setResults(searchProducts(text)); // Non-blocking update
    });
  };

  return (
    <View>
      <TextInput value={query} onChangeText={handleSearch} />
      {isPending && <ActivityIndicator />}
      <FlatList data={results} renderItem={renderItem} />
    </View>
  );
};
```

---

## Turbo Modules

Lazy-loaded, type-safe native modules:

```typescript
// NativeCalculator.ts — TypeSpec
import type { TurboModule } from 'react-native';
import { TurboModuleRegistry } from 'react-native';

export interface Spec extends TurboModule {
  // Synchronous
  add(a: number, b: number): number;
  multiply(a: number, b: number): number;

  // Asynchronous
  fetchData(url: string): Promise<string>;

  // Constants (evaluated at module init)
  getConstants(): {
    platform: string;
    version: string;
  };
}

export default TurboModuleRegistry.getEnforcing<Spec>('NativeCalculator');
```

### Codegen

Codegen reads TypeScript specs and generates native boilerplate:

```bash
# Generates:
# - C++ headers and implementations
# - Objective-C++ bridge code (iOS)
# - Java/Kotlin interface (Android)
npx react-native codegen
```

---

## Expo Modules API

The modern, simplified way to write native modules:

```swift
// ios/MyModule.swift
import ExpoModulesCore

public class MyModule: Module {
  public func definition() -> ModuleDefinition {
    Name("MyModule")

    Constants(["PI": Double.pi])

    Function("hello") { (name: String) -> String in
      return "Hello, \(name)!"
    }

    AsyncFunction("fetchData") { (url: String) -> String in
      let (data, _) = try await URLSession.shared.data(from: URL(string: url)!)
      return String(data: data, encoding: .utf8)!
    }

    View(MyNativeView.self) {
      Prop("color") { (view, color: UIColor) in
        view.backgroundColor = color
      }
      Events("onTap")
    }
  }
}
```

```kotlin
// android/MyModule.kt
class MyModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("MyModule")
    Function("hello") { name: String -> "Hello, $name!" }
  }
}
```

---

## React Native for Web

```bash
npx expo install react-native-web react-dom @expo/metro-runtime
```

```typescript
// Cross-platform components work automatically
// Platform-specific code:
import { Platform } from 'react-native';

const styles = StyleSheet.create({
  container: {
    maxWidth: Platform.OS === 'web' ? 1200 : undefined,
    cursor: Platform.OS === 'web' ? 'pointer' : undefined,
  },
});
```

---

## Key Takeaways

:::info Summary
- **JSI** enables 1000x faster native communication (sync, direct)
- **Fabric** brings concurrent rendering to React Native
- **Turbo Modules** are lazy-loaded and type-safe via Codegen
- **Expo Modules API** simplifies native module development
- New Architecture is the default in React Native 0.76+
:::

## Next Steps

→ Continue to [Emerging Trends](/docs/13-advanced-topics/emerging-trends)
