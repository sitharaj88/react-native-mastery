---
sidebar_position: 3
title: Services & Alternatives
description: Analytics, Crashlytics, Remote Config, Supabase, and Appwrite
---

# Backend Services & Alternatives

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

## Firebase Analytics

```typescript
import analytics from '@react-native-firebase/analytics';

// Screen tracking
await analytics().logScreenView({ screen_name: 'ProductDetail', screen_class: 'ProductScreen' });

// Custom events
await analytics().logEvent('add_to_cart', { item_id: product.id, price: product.price });
await analytics().logEvent('purchase', { value: total, currency: 'USD' });

// User properties
await analytics().setUserId(user.id);
await analytics().setUserProperty('subscription_tier', 'premium');
```

## Crashlytics

```typescript
import crashlytics from '@react-native-firebase/crashlytics';

// Set user context
crashlytics().setUserId(user.id);
crashlytics().setAttribute('role', user.role);

// Log non-fatal errors
try {
  await riskyOperation();
} catch (error) {
  crashlytics().recordError(error);
}

// Custom log messages
crashlytics().log('User performed checkout');

// Global error handler
ErrorUtils.setGlobalHandler((error, isFatal) => {
  crashlytics().recordError(error);
});
```

## Remote Config

```typescript
import remoteConfig from '@react-native-firebase/remote-config';

await remoteConfig().setDefaults({ show_promo: false, min_version: '1.0.0' });
await remoteConfig().fetchAndActivate();

const showPromo = remoteConfig().getValue('show_promo').asBoolean();
const minVersion = remoteConfig().getValue('min_version').asString();
```

---

## Supabase — Open-Source Alternative

```typescript
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Auth
const { data, error } = await supabase.auth.signUp({ email, password });
const { data: session } = await supabase.auth.signInWithPassword({ email, password });

// Database (PostgreSQL)
const { data: products } = await supabase
  .from('products')
  .select('*')
  .eq('category', 'electronics')
  .order('price', { ascending: true })
  .limit(20);

// Real-time subscriptions
const channel = supabase
  .channel('messages')
  .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' },
    (payload) => setMessages(prev => [...prev, payload.new]))
  .subscribe();

// Storage
const { data } = await supabase.storage.from('avatars').upload(`${userId}.jpg`, file);
```

## Appwrite

```typescript
import { Client, Account, Databases } from 'appwrite';

const client = new Client().setEndpoint(APPWRITE_URL).setProject(PROJECT_ID);
const account = new Account(client);
const databases = new Databases(client);

// Auth
await account.create('unique()', email, password, name);
await account.createEmailSession(email, password);

// Database
const docs = await databases.listDocuments(DATABASE_ID, COLLECTION_ID, [
  Query.equal('status', 'active'),
]);
```

---

## Comparison

| Feature | Firebase | Supabase | Appwrite |
|---------|----------|----------|----------|
| **Database** | Firestore (NoSQL) | PostgreSQL (SQL) | Documents |
| **Real-time** | ✅ | ✅ | ✅ |
| **Auth** | ✅ | ✅ | ✅ |
| **Storage** | ✅ | ✅ | ✅ |
| **Self-hosted** | ❌ | ✅ | ✅ |
| **Analytics** | ✅ | ❌ | ❌ |
| **Pricing** | Pay-as-you-go | Free tier generous | Free self-hosted |

---

## Key Takeaways

:::info Summary
- Firebase for comprehensive BaaS with excellent React Native support
- Supabase for PostgreSQL-based projects (open-source, self-hostable)
- Appwrite as another self-hosted alternative
- Analytics + Crashlytics + Remote Config form the Firebase monitoring trifecta
- Choose based on: SQL vs NoSQL, self-hosting needs, and team expertise
:::

## Next Steps

→ Continue to [Module 8: Animations & Gestures](/docs/08-animations-gestures/animations)
