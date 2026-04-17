---
title: Mobile Security
sidebar_label: Security
sidebar_position: 3
description: OWASP Mobile Top 10, secure storage, SSL pinning, code obfuscation, and jailbreak detection for React Native
---

# Mobile Security

<div className="module-info">
  <div className="module-info-item">
    <div className="label">Duration</div>
    <div className="value">4 Hours</div>
  </div>
  <div className="module-info-item">
    <div className="label">Level</div>
    <div className="value">Advanced</div>
  </div>
  <div className="module-info-item">
    <div className="label">Prerequisites</div>
    <div className="value">Native Modules, Networking</div>
  </div>
</div>

## OWASP Mobile Top 10

| # | Risk | React Native Mitigation |
|---|------|------------------------|
| M1 | Improper Credential Usage | Keychain/Keystore, never hardcode secrets |
| M2 | Inadequate Supply Chain Security | Lock dependencies, audit with `npm audit` |
| M3 | Insecure Authentication | Biometrics, OAuth 2.0 + PKCE, token rotation |
| M4 | Insufficient Input Validation | Zod schemas, sanitize all inputs |
| M5 | Insecure Communication | TLS 1.3, certificate pinning |
| M6 | Inadequate Privacy Controls | Minimize data collection, encrypt at rest |
| M7 | Insufficient Binary Protections | Obfuscation, jailbreak detection |
| M8 | Security Misconfiguration | Disable debug in production, secure headers |
| M9 | Insecure Data Storage | Encrypted storage, no sensitive data in logs |
| M10 | Insufficient Cryptography | Use platform crypto APIs, avoid custom crypto |

## Secure Storage

### Keychain (iOS) / Keystore (Android)

```bash
npm install react-native-keychain
```

```typescript
import * as Keychain from 'react-native-keychain';

// Store credentials securely
async function storeCredentials(username: string, token: string): Promise<void> {
  await Keychain.setGenericPassword(username, token, {
    service: 'com.yourapp.auth',
    accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_ANY_OR_DEVICE_PASSCODE,
    accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
    securityLevel: Keychain.SECURITY_LEVEL.SECURE_HARDWARE,
  });
}

// Retrieve credentials
async function getCredentials(): Promise<{ username: string; token: string } | null> {
  const credentials = await Keychain.getGenericPassword({
    service: 'com.yourapp.auth',
  });
  
  if (credentials) {
    return { username: credentials.username, token: credentials.password };
  }
  return null;
}

// Clear on logout
async function clearCredentials(): Promise<void> {
  await Keychain.resetGenericPassword({ service: 'com.yourapp.auth' });
}
```

### Encrypted MMKV Storage

```typescript
import { MMKV } from 'react-native-mmkv';

// Create encrypted MMKV instance
const secureStorage = new MMKV({
  id: 'secure-storage',
  encryptionKey: 'your-encryption-key', // Derive from Keychain-stored key
});

// ❌ Never store sensitive data in AsyncStorage (unencrypted)
// ✅ Use MMKV with encryption or Keychain
secureStorage.set('session.refreshToken', refreshToken);
const token = secureStorage.getString('session.refreshToken');
```

## SSL/Certificate Pinning

### With react-native-ssl-pinning

```bash
npm install react-native-ssl-pinning
```

```typescript
import { fetch as pinnedFetch } from 'react-native-ssl-pinning';

async function secureApiCall(endpoint: string, options: RequestInit) {
  const response = await pinnedFetch(`https://api.yourapp.com${endpoint}`, {
    method: options.method ?? 'GET',
    headers: options.headers as Record<string, string>,
    body: options.body as string,
    sslPinning: {
      certs: ['api_yourapp_com'], // Certificate file name in assets
    },
    timeoutInterval: 30000,
  });

  return response.json();
}
```

### Public Key Pinning

```typescript
// More resilient than certificate pinning — survives cert renewal
const response = await pinnedFetch(url, {
  sslPinning: {
    certs: ['sha256/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA='],
  },
});
```

## Authentication Security

### Biometric Authentication

```bash
npm install react-native-biometrics
```

```typescript
import ReactNativeBiometrics from 'react-native-biometrics';

const biometrics = new ReactNativeBiometrics();

async function authenticateWithBiometrics(): Promise<boolean> {
  const { available, biometryType } = await biometrics.isSensorAvailable();
  
  if (!available) return false;

  const { success } = await biometrics.simplePrompt({
    promptMessage: 'Verify your identity',
    cancelButtonText: 'Use password instead',
  });

  return success;
}

// Biometric-protected key generation (for signing)
async function createBiometricKeys() {
  const { publicKey } = await biometrics.createKeys();
  // Send publicKey to backend for verification
  await api.registerBiometricKey(publicKey);
}

// Sign a challenge with biometric-protected private key
async function biometricSign(challenge: string): Promise<string | null> {
  const { success, signature } = await biometrics.createSignature({
    promptMessage: 'Authenticate to continue',
    payload: challenge,
  });
  
  return success ? signature : null;
}
```

### Secure Token Management

```typescript
class TokenManager {
  private static readonly ACCESS_TOKEN_KEY = 'auth.accessToken';
  private static readonly REFRESH_TOKEN_KEY = 'auth.refreshToken';

  static async storeTokens(access: string, refresh: string): Promise<void> {
    // Access token in encrypted MMKV (fast access)
    secureStorage.set(this.ACCESS_TOKEN_KEY, access);
    // Refresh token in Keychain (highest security)
    await Keychain.setGenericPassword('refresh', refresh, {
      service: 'com.yourapp.refresh',
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
    });
  }

  static getAccessToken(): string | undefined {
    return secureStorage.getString(this.ACCESS_TOKEN_KEY);
  }

  static async getRefreshToken(): Promise<string | null> {
    const creds = await Keychain.getGenericPassword({ service: 'com.yourapp.refresh' });
    return creds ? creds.password : null;
  }

  static async clearAll(): Promise<void> {
    secureStorage.delete(this.ACCESS_TOKEN_KEY);
    await Keychain.resetGenericPassword({ service: 'com.yourapp.refresh' });
  }
}
```

## Code Obfuscation

### Hermes Bytecode (Built-in)

React Native 0.70+ uses Hermes by default, which compiles JS to bytecode — providing basic obfuscation.

```javascript
// android/app/build.gradle
project.ext.react = [
    enableHermes: true, // Default in RN 0.70+
]
```

### ProGuard (Android)

```groovy
// android/app/build.gradle
android {
    buildTypes {
        release {
            minifyEnabled true
            shrinkResources true
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
        }
    }
}
```

```
# proguard-rules.pro
-keep class com.yourapp.** { *; }
-keep class com.facebook.react.** { *; }
-dontwarn com.facebook.react.**

# Remove logging
-assumenosideeffects class android.util.Log {
    public static int d(...);
    public static int v(...);
    public static int i(...);
}
```

## Jailbreak / Root Detection

```bash
npm install react-native-jail-monkey
```

```typescript
import JailMonkey from 'react-native-jail-monkey';

function SecurityGate({ children }: { children: React.ReactNode }) {
  const [isCompromised, setIsCompromised] = useState(false);

  useEffect(() => {
    const checks = {
      jailbroken: JailMonkey.isJailBroken(),
      debugged: JailMonkey.isDebuggedMode(),
      emulator: !JailMonkey.isOnRealDevice(),
    };

    if (checks.jailbroken || checks.debugged) {
      setIsCompromised(true);
      // Report to security monitoring
      analytics.track('security_alert', checks);
    }
  }, []);

  if (isCompromised) {
    return (
      <View style={styles.warningScreen}>
        <ShieldIcon color="#EF4444" size={64} />
        <Text style={styles.warningTitle}>Security Risk Detected</Text>
        <Text style={styles.warningText}>
          This app cannot run on modified devices for your security.
        </Text>
      </View>
    );
  }

  return <>{children}</>;
}
```

## Network Security

### Preventing Data Leaks

```typescript
// Disable screenshots on sensitive screens
import { Platform, NativeModules } from 'react-native';

function usePreventScreenCapture(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    
    if (Platform.OS === 'android') {
      NativeModules.FlagSecure?.activate();
      return () => NativeModules.FlagSecure?.deactivate();
    }
  }, [enabled]);
}

// Disable copy-paste on sensitive inputs
<TextInput
  secureTextEntry={true}
  contextMenuHidden={true}  // Disable copy/paste menu
  autoComplete="off"
  autoCorrect={false}
/>
```

### Secure API Client

```typescript
import axios from 'axios';

const secureClient = axios.create({
  baseURL: 'https://api.yourapp.com',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'X-App-Version': APP_VERSION,
    'X-Platform': Platform.OS,
  },
});

// Request interceptor — attach token
secureClient.interceptors.request.use(async (config) => {
  const token = TokenManager.getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor — handle token refresh
secureClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      const refreshToken = await TokenManager.getRefreshToken();
      if (refreshToken) {
        const { accessToken, newRefreshToken } = await authApi.refresh(refreshToken);
        await TokenManager.storeTokens(accessToken, newRefreshToken);
        error.config.headers.Authorization = `Bearer ${accessToken}`;
        return secureClient(error.config);
      }
      // Redirect to login
      navigationRef.navigate('Login');
    }
    return Promise.reject(error);
  },
);
```

## Security Checklist

- [ ] Sensitive data stored in Keychain/Keystore, not AsyncStorage
- [ ] SSL pinning enabled for all API endpoints
- [ ] Hermes bytecode compilation enabled
- [ ] ProGuard enabled for Android release builds
- [ ] No secrets or API keys in JavaScript bundle
- [ ] Console logs stripped in production
- [ ] Jailbreak/root detection implemented
- [ ] Biometric authentication for sensitive operations
- [ ] Token refresh with rotation implemented
- [ ] Screenshot prevention on sensitive screens
- [ ] Input validation with Zod schemas
- [ ] Dependencies audited regularly (`npm audit`)

## Next Steps

- [CI/CD Pipelines](/docs/publishing-deployment/cicd-pipelines) — secure build pipelines
- [App Store Publishing](/docs/publishing-deployment/app-publishing) — secure distribution
