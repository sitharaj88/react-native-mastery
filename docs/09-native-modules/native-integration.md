---
sidebar_position: 1
title: Native Integration
description: Bridging Swift/Kotlin to JavaScript, Turbo Modules, and Fabric Components
---

# Native Integration

<div className="module-info">
  <div className="module-info-item">
    <div className="label">Module</div>
    <div className="value">9 of 13</div>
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

## Native Module (Bridge — Legacy)

### iOS (Swift)

```swift
// ios/DeviceInfoModule.swift
import Foundation

@objc(DeviceInfoModule)
class DeviceInfoModule: NSObject {

  @objc func getDeviceName(_ resolve: @escaping RCTPromiseResolveBlock,
                           reject: @escaping RCTPromiseRejectBlock) {
    resolve(UIDevice.current.name)
  }

  @objc func getBatteryLevel(_ resolve: @escaping RCTPromiseResolveBlock,
                             reject: @escaping RCTPromiseRejectBlock) {
    UIDevice.current.isBatteryMonitoringEnabled = true
    resolve(UIDevice.current.batteryLevel)
  }

  @objc static func requiresMainQueueSetup() -> Bool { return false }
}
```

### Android (Kotlin)

```kotlin
// android/app/src/main/java/com/myapp/DeviceInfoModule.kt
class DeviceInfoModule(reactContext: ReactApplicationContext) :
  ReactContextBaseJavaModule(reactContext) {

  override fun getName() = "DeviceInfoModule"

  @ReactMethod
  fun getDeviceName(promise: Promise) {
    promise.resolve(Build.MODEL)
  }

  @ReactMethod
  fun getBatteryLevel(promise: Promise) {
    val batteryManager = reactApplicationContext
      .getSystemService(Context.BATTERY_SERVICE) as BatteryManager
    val level = batteryManager.getIntProperty(BatteryManager.BATTERY_PROPERTY_CAPACITY)
    promise.resolve(level)
  }
}
```

### JavaScript Usage

```typescript
import { NativeModules } from 'react-native';

const { DeviceInfoModule } = NativeModules;

const deviceName = await DeviceInfoModule.getDeviceName();
const batteryLevel = await DeviceInfoModule.getBatteryLevel();
```

---

## Turbo Modules (New Architecture)

### TypeSpec Definition

```typescript
// src/NativeDeviceInfo.ts
import type { TurboModule } from 'react-native';
import { TurboModuleRegistry } from 'react-native';

export interface Spec extends TurboModule {
  getDeviceName(): string;  // Synchronous!
  getBatteryLevel(): Promise<number>;
  multiply(a: number, b: number): number;
}

export default TurboModuleRegistry.getEnforcing<Spec>('NativeDeviceInfo');
```

Codegen generates native boilerplate from this TypeScript spec automatically.

---

## Fabric Components

Custom native UI components using the new renderer:

```typescript
// src/NativeMapView.ts
import type { ViewProps } from 'react-native';
import type { HostComponent } from 'react-native';
import codegenNativeComponent from 'react-native/Libraries/Utilities/codegenNativeComponent';

interface NativeMapViewProps extends ViewProps {
  latitude: number;
  longitude: number;
  zoomLevel: number;
  onRegionChange?: (event: { nativeEvent: { lat: number; lng: number } }) => void;
}

export default codegenNativeComponent<NativeMapViewProps>('NativeMapView') as HostComponent<NativeMapViewProps>;
```

---

## Expo Modules API

The simplest way to create native modules in Expo:

```typescript
// modules/device-info/index.ts
import { requireNativeModule } from 'expo-modules-core';

const DeviceInfo = requireNativeModule('DeviceInfo');

export function getDeviceName(): string {
  return DeviceInfo.getDeviceName();
}
```

```swift
// modules/device-info/ios/DeviceInfoModule.swift
import ExpoModulesCore

public class DeviceInfoModule: Module {
  public func definition() -> ModuleDefinition {
    Name("DeviceInfo")

    Function("getDeviceName") {
      return UIDevice.current.name
    }
  }
}
```

---

## Key Takeaways

:::info Summary
- **Turbo Modules** replace legacy Bridge modules with type-safe, lazy-loaded modules
- **Fabric Components** replace legacy native UI components
- **Codegen** auto-generates native code from TypeScript specs
- **Expo Modules API** simplifies native module creation for Expo projects
- Use legacy Bridge only for existing modules not yet migrated
:::

## Next Steps

→ Continue to [Device Features](/docs/09-native-modules/device-features)
