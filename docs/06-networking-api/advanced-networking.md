---
sidebar_position: 2
title: Advanced Networking
description: GraphQL with Apollo, WebSocket, image upload, and offline-first patterns
---

# Advanced Networking

<div className="module-info">
  <div className="module-info-item">
    <div className="label">Module</div>
    <div className="value">6 of 13</div>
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

## GraphQL with Apollo Client

```typescript
import { ApolloClient, InMemoryCache, ApolloProvider, gql, useQuery, useMutation } from '@apollo/client';

const client = new ApolloClient({
  uri: 'https://api.example.com/graphql',
  cache: new InMemoryCache(),
  headers: { Authorization: `Bearer ${token}` },
});

// Query
const GET_PRODUCTS = gql`
  query GetProducts($category: String, $limit: Int) {
    products(category: $category, limit: $limit) {
      id
      name
      price
      image
      rating
    }
  }
`;

const ProductList = ({ category }: { category: string }) => {
  const { data, loading, error } = useQuery(GET_PRODUCTS, {
    variables: { category, limit: 20 },
  });

  if (loading) return <ActivityIndicator />;
  return <FlatList data={data?.products} renderItem={renderProduct} />;
};

// Mutation
const CREATE_ORDER = gql`
  mutation CreateOrder($input: OrderInput!) {
    createOrder(input: $input) { id status total }
  }
`;

const [createOrder, { loading }] = useMutation(CREATE_ORDER, {
  refetchQueries: ['GetOrders'],
});
```

---

## WebSocket Real-Time Communication

```typescript
// Using Socket.IO
import { io } from 'socket.io-client';

const useSocket = (url: string) => {
  const socketRef = useRef(null);

  useEffect(() => {
    socketRef.current = io(url, {
      transports: ['websocket'],
      auth: { token: authToken },
    });

    socketRef.current.on('connect', () => console.log('Connected'));
    socketRef.current.on('message', handleMessage);
    socketRef.current.on('typing', handleTyping);

    return () => {
      socketRef.current?.disconnect();
    };
  }, [url]);

  const sendMessage = useCallback((message: string) => {
    socketRef.current?.emit('message', { text: message, timestamp: Date.now() });
  }, []);

  return { sendMessage };
};
```

---

## Image Upload

```typescript
const uploadImage = async (imageUri: string) => {
  const formData = new FormData();
  formData.append('image', {
    uri: imageUri,
    type: 'image/jpeg',
    name: 'upload.jpg',
  } as any);

  const response = await apiClient.post('/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (progressEvent) => {
      const percent = Math.round((progressEvent.loaded * 100) / (progressEvent.total ?? 1));
      setUploadProgress(percent);
    },
  });

  return response.data.url;
};
```

---

## Offline-First Pattern

```typescript
import NetInfo from '@react-native-community/netinfo';

// Online manager for TanStack Query
import { onlineManager } from '@tanstack/react-query';

onlineManager.setEventListener((setOnline) => {
  return NetInfo.addEventListener((state) => {
    setOnline(!!state.isConnected);
  });
});

// Queue mutations when offline
const useOfflineMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createOrder,
    onMutate: async (newOrder) => {
      // Save to local queue
      const queue = storage.getString('mutation_queue') ?? '[]';
      const parsed = JSON.parse(queue);
      parsed.push({ type: 'createOrder', data: newOrder, timestamp: Date.now() });
      storage.set('mutation_queue', JSON.stringify(parsed));
    },
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
};
```

---

## Key Takeaways

:::info Summary
- **Apollo Client** for GraphQL with built-in caching
- **WebSocket** (Socket.IO) for real-time features like chat
- `FormData` for image/file uploads with progress tracking
- **Offline-first** with TanStack Query's online manager + local queue
- Always handle network errors gracefully with retry logic
:::

## Next Steps

→ Continue to [Module 7: Firebase & Backend](/docs/07-firebase-backend/authentication)
