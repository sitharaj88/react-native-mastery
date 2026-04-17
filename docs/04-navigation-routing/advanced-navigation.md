---
sidebar_position: 2
title: Advanced Navigation
description: Expo Router, authentication flows, and custom transitions
---

# Advanced Navigation

<div className="module-info">
  <div className="module-info-item">
    <div className="label">Module</div>
    <div className="value">4 of 13</div>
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

## Expo Router — File-Based Routing

Expo Router brings Next.js-style file-based routing to React Native:

```
app/
├── _layout.tsx          # Root layout
├── index.tsx            # Home screen (/)
├── (tabs)/
│   ├── _layout.tsx      # Tab layout
│   ├── index.tsx        # Home tab
│   ├── search.tsx       # Search tab
│   └── profile.tsx      # Profile tab
├── (auth)/
│   ├── _layout.tsx      # Auth layout (no tabs)
│   ├── login.tsx        # /login
│   └── register.tsx     # /register
├── product/
│   └── [id].tsx         # /product/:id (dynamic route)
└── settings/
    ├── _layout.tsx      # Nested layout
    ├── index.tsx         # /settings
    └── notifications.tsx # /settings/notifications
```

```tsx
// app/_layout.tsx
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="product/[id]" options={{ title: 'Product' }} />
    </Stack>
  );
}

// app/product/[id].tsx
import { useLocalSearchParams } from 'expo-router';

export default function ProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <Text>Product: {id}</Text>;
}

// Navigation with Expo Router
import { Link, router } from 'expo-router';

// Declarative
<Link href="/product/123">View Product</Link>

// Imperative
router.push('/product/123');
router.replace('/login');
router.back();
```

---

## Authentication Flow

```tsx
// Common pattern: switch between auth and main stacks
const RootNavigator = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isAuthenticated ? (
        <Stack.Screen name="Main" component={MainTabNavigator} />
      ) : (
        <Stack.Screen
          name="Auth"
          component={AuthStack}
          options={{ animationTypeForReplace: 'pop' }}
        />
      )}
    </Stack.Navigator>
  );
};

// With Expo Router — use redirect
// app/(tabs)/_layout.tsx
import { Redirect } from 'expo-router';

export default function TabLayout() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Redirect href="/login" />;
  }

  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
    </Tabs>
  );
}
```

---

## Custom Screen Transitions

```tsx
import { TransitionPresets } from '@react-navigation/stack';

// Modal presentation
<Stack.Screen
  name="Modal"
  component={ModalScreen}
  options={{
    presentation: 'modal',
    ...TransitionPresets.ModalPresentationIOS,
  }}
/>

// Full-screen modal
<Stack.Screen
  name="Fullscreen"
  component={FullscreenScreen}
  options={{
    presentation: 'fullScreenModal',
    animation: 'slide_from_bottom',
  }}
/>

// Transparent modal
<Stack.Screen
  name="Overlay"
  component={OverlayScreen}
  options={{
    presentation: 'transparentModal',
    animation: 'fade',
  }}
/>

// Custom animation with Reanimated
<Stack.Navigator
  screenOptions={{
    animation: 'fade_from_bottom',
    customAnimationOnGesture: true,
  }}
>
```

---

## Navigation State Persistence

```tsx
const App = () => {
  const [isReady, setIsReady] = useState(false);
  const [initialState, setInitialState] = useState();

  useEffect(() => {
    const restoreState = async () => {
      const savedState = await AsyncStorage.getItem('NAV_STATE');
      if (savedState) setInitialState(JSON.parse(savedState));
      setIsReady(true);
    };
    restoreState();
  }, []);

  if (!isReady) return <SplashScreen />;

  return (
    <NavigationContainer
      initialState={initialState}
      onStateChange={(state) => {
        AsyncStorage.setItem('NAV_STATE', JSON.stringify(state));
      }}
    >
      {/* ... */}
    </NavigationContainer>
  );
};
```

---

## Key Takeaways

:::info Summary
- **Expo Router** is the recommended choice for new projects (file-based routing)
- Use conditional rendering for auth flow (not resetting navigation state)
- Deep linking works automatically with Expo Router
- Use `presentation: 'modal'` for overlay screens
- Persist navigation state for better UX during development
:::

## Next Steps

→ Continue to [Module 5: State Management](/docs/05-state-management/local-global-state)
