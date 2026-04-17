---
sidebar_position: 2
title: Operations & Monitoring
description: OTA updates with EAS Update, Sentry error tracking, and production monitoring
---

# Operations & Monitoring

<div className="module-info">
  <div className="module-info-item">
    <div className="label">Module</div>
    <div className="value">12 of 13</div>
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

## OTA Updates — EAS Update

Ship JavaScript changes instantly without app store review:

```bash
# Setup
eas update:configure

# Publish update to preview channel
eas update --branch preview --message "Fix checkout bug"

# Publish to production
eas update --branch production --message "Holiday promo banner"
```

### Update Configuration

```json
// app.json
{
  "expo": {
    "updates": {
      "url": "https://u.expo.dev/your-project-id",
      "fallbackToCacheTimeout": 0
    },
    "runtimeVersion": {
      "policy": "appVersion"
    }
  }
}
```

### Programmatic Update Check

```typescript
import * as Updates from 'expo-updates';

const checkForUpdate = async () => {
  const update = await Updates.checkForUpdateAsync();
  if (update.isAvailable) {
    await Updates.fetchUpdateAsync();
    // Prompt user or auto-restart
    Alert.alert(
      'Update Available',
      'A new version has been downloaded. Restart to apply?',
      [
        { text: 'Later' },
        { text: 'Restart', onPress: () => Updates.reloadAsync() },
      ]
    );
  }
};
```

### What Can OTA Update?

| Can Update (JS Bundle) | Cannot Update (Native) |
|------------------------|----------------------|
| UI components | Native modules |
| Business logic | App permissions |
| Assets (images, fonts) | Native dependencies |
| Navigation | Build configuration |
| Styling | App icon / splash |

---

## Sentry — Error Monitoring

```bash
npx expo install @sentry/react-native
```

```typescript
import * as Sentry from '@sentry/react-native';

Sentry.init({
  dsn: 'https://your-dsn@sentry.io/project-id',
  tracesSampleRate: 0.2,
  environment: __DEV__ ? 'development' : 'production',
  enableAutoSessionTracking: true,
});

// Wrap root component
export default Sentry.wrap(App);

// Manual error capture
try {
  await placeOrder(cart);
} catch (error) {
  Sentry.captureException(error, {
    tags: { flow: 'checkout' },
    extra: { cartItems: cart.items.length },
  });
}

// Add breadcrumbs for debugging context
Sentry.addBreadcrumb({
  message: 'User tapped checkout button',
  category: 'ui.click',
  level: 'info',
});

// Set user context
Sentry.setUser({ id: user.id, email: user.email });
```

---

## Firebase Crashlytics

```typescript
import crashlytics from '@react-native-firebase/crashlytics';

// Set user context
crashlytics().setUserId(user.id);
crashlytics().setAttribute('plan', user.plan);

// Log non-fatal errors
crashlytics().recordError(new Error('Payment processing failed'));

// Log breadcrumbs
crashlytics().log('User started checkout flow');
```

---

## Performance Monitoring

```typescript
// Firebase Performance
import perf from '@react-native-firebase/perf';

const trace = await perf().startTrace('checkout_flow');
trace.putAttribute('cart_size', String(cart.items.length));

await processCheckout();

trace.putMetric('total_amount', cart.total);
await trace.stop();

// HTTP metrics (automatic with Firebase)
// App startup time (automatic)
// Screen rendering time (automatic)
```

---

## Key Takeaways

:::info Summary
- **EAS Update** ships JS changes instantly — no app store review needed
- OTA can update JS/assets but NOT native code
- **Sentry** for detailed error tracking with breadcrumbs and user context
- **Crashlytics** for crash reporting (integrates with Firebase)
- Monitor performance with Firebase Performance or custom traces
:::

## Next Steps

→ Continue to [Module 13: Advanced Topics](/docs/13-advanced-topics/new-architecture)
