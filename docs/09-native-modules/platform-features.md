---
sidebar_position: 3
title: Platform Features
description: Notifications, In-App Purchases, Deep Linking, and Dynamic Links
---

# Platform Features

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

## Local Notifications

```typescript
import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

const scheduleNotification = async () => {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Reminder',
      body: 'Time to complete your daily task!',
      data: { screen: 'Tasks' },
    },
    trigger: { seconds: 60, repeats: false },
  });
};

// Listen for notification taps
useEffect(() => {
  const subscription = Notifications.addNotificationResponseReceivedListener(response => {
    const screen = response.notification.request.content.data?.screen;
    if (screen) navigation.navigate(screen);
  });
  return () => subscription.remove();
}, []);
```

---

## In-App Purchases

```typescript
import { useIAP, requestSubscription, getSubscriptions } from 'react-native-iap';

const SubscriptionScreen = () => {
  const { connected, subscriptions, currentPurchase } = useIAP();

  useEffect(() => {
    if (connected) {
      getSubscriptions({ skus: ['monthly_pro', 'yearly_pro'] });
    }
  }, [connected]);

  useEffect(() => {
    if (currentPurchase) {
      // Validate receipt on server
      validateReceipt(currentPurchase.transactionReceipt);
    }
  }, [currentPurchase]);

  const handleSubscribe = async (sku: string) => {
    await requestSubscription({ sku });
  };

  return (
    <View>
      {subscriptions.map(sub => (
        <Pressable key={sub.productId} onPress={() => handleSubscribe(sub.productId)}>
          <Text>{sub.title} — {sub.localizedPrice}</Text>
        </Pressable>
      ))}
    </View>
  );
};
```

---

## Deep Linking

```typescript
import { Linking } from 'react-native';

// Handle incoming links
useEffect(() => {
  const handleDeepLink = ({ url }: { url: string }) => {
    const route = parseDeepLink(url);
    if (route) navigation.navigate(route.screen, route.params);
  };

  // App was opened via deep link
  Linking.getInitialURL().then(url => {
    if (url) handleDeepLink({ url });
  });

  // App is already open and receives link
  const subscription = Linking.addEventListener('url', handleDeepLink);
  return () => subscription.remove();
}, []);

// Open external URLs
const openURL = async (url: string) => {
  const supported = await Linking.canOpenURL(url);
  if (supported) await Linking.openURL(url);
};
```

### Universal Links / App Links

```typescript
// With Expo Router, deep linking is automatic based on file structure
// app/product/[id].tsx handles:
// - myapp://product/123
// - https://myapp.com/product/123

// For bare RN, configure:
// iOS: Associated Domains in Xcode
// Android: intent-filter in AndroidManifest.xml
```

---

## Dynamic Links

```typescript
import dynamicLinks from '@react-native-firebase/dynamic-links';

// Create dynamic link
const link = await dynamicLinks().buildShortLink({
  link: 'https://myapp.com/product/123',
  domainUriPrefix: 'https://myapp.page.link',
  android: { packageName: 'com.myapp' },
  ios: { bundleId: 'com.myapp', appStoreId: '123456789' },
});

// Handle incoming dynamic links
useEffect(() => {
  // App opened from dynamic link
  dynamicLinks().getInitialLink().then(link => {
    if (link) handleDynamicLink(link.url);
  });

  // App already open
  const unsubscribe = dynamicLinks().onLink(link => handleDynamicLink(link.url));
  return unsubscribe;
}, []);
```

---

## Key Takeaways

:::info Summary
- Local notifications for reminders and scheduled alerts
- In-App Purchases require server-side receipt validation
- Deep linking enables URL-based navigation into your app
- Dynamic Links work across install states (deferred deep linking)
- Always handle both cold start and warm start link scenarios
:::

## Next Steps

→ Continue to [Module 10: Testing & QA](/docs/10-testing-qa/unit-testing)
