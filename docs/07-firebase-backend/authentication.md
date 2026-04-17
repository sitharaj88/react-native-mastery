---
sidebar_position: 1
title: Authentication
description: React Native Firebase setup and multi-provider authentication
---

# Firebase Authentication

<div className="module-info">
  <div className="module-info-item">
    <div className="label">Module</div>
    <div className="value">7 of 13</div>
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

## React Native Firebase Setup

```bash
npm install @react-native-firebase/app @react-native-firebase/auth
# iOS
cd ios && pod install

# Expo (with config plugin)
npx expo install @react-native-firebase/app @react-native-firebase/auth
```

## Authentication Methods

### Email/Password

```typescript
import auth from '@react-native-firebase/auth';

const signUp = async (email: string, password: string) => {
  const userCredential = await auth().createUserWithEmailAndPassword(email, password);
  await userCredential.user.sendEmailVerification();
  return userCredential.user;
};

const signIn = async (email: string, password: string) => {
  const userCredential = await auth().signInWithEmailAndPassword(email, password);
  return userCredential.user;
};

const resetPassword = async (email: string) => {
  await auth().sendPasswordResetEmail(email);
};
```

### Google Sign-In

```typescript
import { GoogleSignin } from '@react-native-google-signin/google-signin';

GoogleSignin.configure({ webClientId: 'YOUR_WEB_CLIENT_ID' });

const signInWithGoogle = async () => {
  await GoogleSignin.hasPlayServices();
  const { idToken } = await GoogleSignin.signIn();
  const credential = auth.GoogleAuthProvider.credential(idToken);
  return auth().signInWithCredential(credential);
};
```

### Apple Sign-In

```typescript
import { appleAuth } from '@invertase/react-native-apple-authentication';

const signInWithApple = async () => {
  const appleAuthResponse = await appleAuth.performRequest({
    requestedOperation: appleAuth.Operation.LOGIN,
    requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
  });
  const { identityToken, nonce } = appleAuthResponse;
  const credential = auth.AppleAuthProvider.credential(identityToken, nonce);
  return auth().signInWithCredential(credential);
};
```

### Phone OTP

```typescript
const signInWithPhone = async (phoneNumber: string) => {
  const confirmation = await auth().signInWithPhoneNumber(phoneNumber);
  // User enters OTP
  const code = await getOtpFromUser();
  await confirmation.confirm(code);
};
```

---

## Auth State Listener

```typescript
const useAuthState = () => {
  const [user, setUser] = useState<FirebaseAuthTypes.User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged((user) => {
      setUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  return { user, loading, isAuthenticated: !!user };
};
```

---

## Key Takeaways

:::info Summary
- Firebase Auth supports Email, Google, Apple, Phone, and more
- Use `onAuthStateChanged` listener for reactive auth state
- Apple Sign-In is **required** on iOS if you offer any social login
- Always handle email verification for email/password auth
- Store additional user data in Firestore (not in Auth profile)
:::

## Next Steps

→ Continue to [Database & Storage](/docs/07-firebase-backend/database-storage)
