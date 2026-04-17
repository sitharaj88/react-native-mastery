---
sidebar_position: 2
title: Database & Storage
description: Cloud Firestore, real-time listeners, and Cloud Storage
---

# Database & Storage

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

## Cloud Firestore

### CRUD Operations

```typescript
import firestore from '@react-native-firebase/firestore';

// Create
const createUser = async (userData: UserData) => {
  const docRef = await firestore().collection('users').add({
    ...userData,
    createdAt: firestore.FieldValue.serverTimestamp(),
  });
  return docRef.id;
};

// Read
const getUser = async (userId: string) => {
  const doc = await firestore().collection('users').doc(userId).get();
  return doc.exists ? { id: doc.id, ...doc.data() } as User : null;
};

// Query
const getActiveUsers = async () => {
  const snapshot = await firestore()
    .collection('users')
    .where('isActive', '==', true)
    .orderBy('createdAt', 'desc')
    .limit(20)
    .get();
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Update
await firestore().collection('users').doc(userId).update({
  name: 'New Name',
  updatedAt: firestore.FieldValue.serverTimestamp(),
});

// Delete
await firestore().collection('users').doc(userId).delete();
```

### Real-Time Listeners

```typescript
const useRealtimeMessages = (chatId: string) => {
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    const unsubscribe = firestore()
      .collection('chats')
      .doc(chatId)
      .collection('messages')
      .orderBy('createdAt', 'desc')
      .limit(50)
      .onSnapshot(snapshot => {
        const newMessages = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        })) as Message[];
        setMessages(newMessages);
      });

    return unsubscribe;
  }, [chatId]);

  return messages;
};
```

---

## Cloud Storage

```typescript
import storage from '@react-native-firebase/storage';

const uploadFile = async (localPath: string, remotePath: string) => {
  const reference = storage().ref(remotePath);
  const task = reference.putFile(localPath);

  task.on('state_changed', snapshot => {
    const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
    setProgress(progress);
  });

  await task;
  return await reference.getDownloadURL();
};

const deleteFile = async (remotePath: string) => {
  await storage().ref(remotePath).delete();
};
```

---

## Push Notifications

```typescript
import messaging from '@react-native-firebase/messaging';

// Request permission (iOS)
const requestPermission = async () => {
  const authStatus = await messaging().requestPermission();
  return authStatus === messaging.AuthorizationStatus.AUTHORIZED;
};

// Get FCM token
const token = await messaging().getToken();

// Background message handler
messaging().setBackgroundMessageHandler(async (message) => {
  console.log('Background message:', message);
});

// Foreground messages
useEffect(() => {
  const unsubscribe = messaging().onMessage(async (message) => {
    // Show in-app notification
    showLocalNotification(message);
  });
  return unsubscribe;
}, []);
```

---

## Key Takeaways

:::info Summary
- Firestore provides real-time sync with `onSnapshot` listeners
- Use `serverTimestamp()` for consistent timestamps across clients
- Cloud Storage integrates seamlessly for file uploads
- FCM handles push notifications on both iOS and Android
- Always unsubscribe from listeners in cleanup functions
:::

## Next Steps

→ Continue to [Services](/docs/07-firebase-backend/services)
