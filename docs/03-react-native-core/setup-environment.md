---
title: Environment Setup & Dev Workflow
sidebar_label: Environment Setup
sidebar_position: 0
description: Complete guide to setting up React Native development environment with Expo and React Native CLI
---

# Environment Setup & Dev Workflow

<div className="module-info">
  <div className="module-info-item">
    <div className="label">Duration</div>
    <div className="value">1 Day</div>
  </div>
  <div className="module-info-item">
    <div className="label">Level</div>
    <div className="value">Beginner</div>
  </div>
  <div className="module-info-item">
    <div className="label">Prerequisites</div>
    <div className="value">Node.js, Terminal</div>
  </div>
</div>

## System Requirements

### macOS (Recommended for iOS + Android)
- macOS 13 (Ventura) or later
- Xcode 15+ (from Mac App Store)
- Android Studio Hedgehog or later
- Node.js 18+ LTS (`nvm install --lts`)
- Watchman (`brew install watchman`)
- CocoaPods (`sudo gem install cocoapods`)
- JDK 17 (`brew install --cask zulu@17`)

### Windows / Linux (Android Only)
- Node.js 18+ LTS
- Android Studio with SDK 34+
- JDK 17
- Git

## Expo vs React Native CLI

| Feature | Expo (Recommended) | React Native CLI |
|---------|-------------------|------------------|
| **Setup Time** | 2 minutes | 30+ minutes |
| **Native Code Access** | Via Expo Modules / dev builds | Full access |
| **OTA Updates** | Built-in (EAS Update) | Manual (CodePush) |
| **Build Service** | EAS Build (cloud) | Local Xcode/Gradle |
| **Best For** | 90% of apps, rapid development | Heavy native customization |

:::tip Enterprise Recommendation
**Start with Expo** for new projects. Expo SDK 51+ supports custom native modules via **Expo Dev Client** and **Expo Modules API**, eliminating the previous limitations.
:::

## Setting Up Expo

### Create a New Project

```bash
# Install the Expo CLI globally (optional, npx works too)
npm install -g expo-cli

# Create a new Expo project with TypeScript
npx create-expo-app@latest MyApp --template blank-typescript

# Navigate into the project
cd MyApp

# Start the development server
npx expo start
```

### Expo Go vs Development Build

```bash
# For quick prototyping — use Expo Go app
npx expo start

# For production apps with custom native modules — use Dev Build
npx expo install expo-dev-client
npx expo start --dev-client

# Create a development build for physical device
eas build --profile development --platform ios
```

### Project Structure (Expo)

```
MyApp/
├── app/                    # App screens (Expo Router)
│   ├── (tabs)/             # Tab navigator group
│   │   ├── index.tsx       # Home tab
│   │   └── explore.tsx     # Explore tab
│   ├── _layout.tsx         # Root layout
│   └── +not-found.tsx      # 404 screen
├── assets/                 # Images, fonts
├── components/             # Reusable components
├── constants/              # Theme, config
├── hooks/                  # Custom hooks
├── app.json                # Expo configuration
├── tsconfig.json           # TypeScript configuration
└── package.json
```

## Setting Up React Native CLI

### Create a New Project

```bash
# Create a new React Native project with TypeScript
npx @react-native-community/cli init MyApp --template react-native-template-typescript

cd MyApp

# iOS: Install pods
cd ios && pod install && cd ..

# Start Metro bundler
npx react-native start

# Run on iOS simulator
npx react-native run-ios

# Run on Android emulator
npx react-native run-android
```

### Android Studio Configuration

```bash
# Set environment variables in ~/.zshrc or ~/.bashrc
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin

# Verify setup
adb devices
emulator -list-avds
```

### Xcode Configuration

```bash
# Install Xcode Command Line Tools
xcode-select --install

# Accept Xcode license
sudo xcodebuild -license accept

# Install CocoaPods
sudo gem install cocoapods

# Navigate to iOS folder and install pods
cd ios && pod install
```

## Metro Bundler

Metro is React Native's JavaScript bundler — equivalent to Webpack for web.

```javascript
// metro.config.js — Custom configuration
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Add SVG transformer
config.transformer.babelTransformerPath = require.resolve('react-native-svg-transformer');
config.resolver.assetExts = config.resolver.assetExts.filter(ext => ext !== 'svg');
config.resolver.sourceExts.push('svg');

module.exports = config;
```

### Metro Commands

```bash
# Start with clean cache
npx expo start --clear

# Reset Metro cache manually
npx react-native start --reset-cache

# Bundle for production (CLI)
npx react-native bundle \
  --platform ios \
  --dev false \
  --entry-file index.js \
  --bundle-output ios/main.jsbundle
```

## Essential VS Code Extensions

| Extension | Purpose |
|-----------|---------|
| **ES7+ React/RN/Redux Snippets** | Component and hook snippets |
| **React Native Tools** | Debugging, IntelliSense |
| **Prettier** | Code formatting |
| **ESLint** | Linting |
| **TypeScript Hero** | Import organization |
| **Color Highlight** | Preview colors in code |
| **GitLens** | Git integration |

### Recommended VS Code Settings

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit",
    "source.organizeImports": "explicit"
  },
  "typescript.preferences.importModuleSpecifier": "non-relative"
}
```

## Running on Physical Devices

### iOS (via USB)

```bash
# Trust the device in Xcode → Window → Devices & Simulators
# Run directly on device
npx react-native run-ios --device "iPhone Name"

# Or with Expo
npx expo run:ios --device
```

### Android (via USB)

```bash
# Enable Developer Options → USB Debugging on the device
adb devices  # Verify device is listed

npx react-native run-android
# Metro will detect the connected device automatically
```

### Wireless Debugging (Android)

```bash
# Connect via USB first, then:
adb tcpip 5555
adb connect <device-ip>:5555
# Disconnect USB — now debugging over WiFi
```

## Environment Troubleshooting

### Common Issues

| Problem | Solution |
|---------|----------|
| `Command not found: react-native` | Use `npx react-native` instead |
| iOS build fails on M1/M2 Mac | Run `arch -x86_64 pod install` |
| Android SDK not found | Set `ANDROID_HOME` in shell profile |
| Metro port 8081 in use | `npx react-native start --port 8082` |
| `node_modules` corruption | `rm -rf node_modules && npm install` |
| Xcode signing error | Set team in Xcode → Signing & Capabilities |
| Gradle build failure | `cd android && ./gradlew clean` |

### Health Check

```bash
# React Native CLI doctor (checks all dependencies)
npx react-native doctor

# Expo diagnostics
npx expo-doctor
```

## Next Steps

Now that your environment is ready, proceed to [React Native Architecture](/docs/react-native-core/architecture) to understand how React Native works under the hood.
