---
title: Offline-First Architecture
sidebar_label: Offline-First
sidebar_position: 3
description: Building resilient offline-first React Native apps with TanStack Query, WatermelonDB, sync strategies, and optimistic UI
---

# Offline-First Architecture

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
    <div className="value">Networking, State Management</div>
  </div>
</div>

## Why Offline-First?

Mobile apps must work reliably in poor or absent network conditions:
- Subway, elevators, rural areas
- Airplane mode
- Intermittent connectivity
- Data-sensitive users on metered connections

## Network Detection

```typescript
import NetInfo, { NetInfoState } from '@react-native-community/netinfo';

function useNetworkStatus() {
  const [isConnected, setIsConnected] = useState(true);
  const [connectionType, setConnectionType] = useState<string>('unknown');

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state: NetInfoState) => {
      setIsConnected(state.isConnected ?? false);
      setConnectionType(state.type);
    });
    return unsubscribe;
  }, []);

  return { isConnected, connectionType };
}

// Show offline banner
function OfflineBanner() {
  const { isConnected } = useNetworkStatus();
  
  if (isConnected) return null;
  
  return (
    <View style={styles.offlineBanner}>
      <WifiOffIcon size={16} color="#FFF" />
      <Text style={styles.offlineText}>You're offline. Changes will sync when reconnected.</Text>
    </View>
  );
}
```

## TanStack Query Offline Support

```bash
npm install @tanstack/react-query @tanstack/query-async-storage-persister @react-native-async-storage/async-storage
```

### Persistent Query Cache

```typescript
import { QueryClient } from '@tanstack/react-query';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister';
import AsyncStorage from '@react-native-async-storage/async-storage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      gcTime: 1000 * 60 * 60 * 24, // 24 hours
      staleTime: 1000 * 60 * 5,     // 5 minutes
      retry: 3,
      retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 30000),
    },
    mutations: {
      retry: 3,
    },
  },
});

const persister = createAsyncStoragePersister({
  storage: AsyncStorage,
  key: 'QUERY_CACHE',
  throttleTime: 1000,
});

function App() {
  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{ persister, maxAge: 1000 * 60 * 60 * 24 }}
      onSuccess={() => {
        // Resume paused mutations after hydration
        queryClient.resumePausedMutations();
      }}
    >
      <AppNavigator />
    </PersistQueryClientProvider>
  );
}
```

### Offline Mutations Queue

```typescript
import { useMutation, useQueryClient, onlineManager } from '@tanstack/react-query';
import NetInfo from '@react-native-community/netinfo';

// Sync online status with TanStack Query
onlineManager.setEventListener((setOnline) => {
  return NetInfo.addEventListener((state) => {
    setOnline(!!state.isConnected);
  });
});

// Mutations automatically pause when offline and retry when online
function useCreateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (todo: NewTodo) => api.createTodo(todo),
    
    // Optimistic update
    onMutate: async (newTodo) => {
      await queryClient.cancelQueries({ queryKey: ['todos'] });
      const previous = queryClient.getQueryData<Todo[]>(['todos']);
      
      queryClient.setQueryData<Todo[]>(['todos'], (old = []) => [
        ...old,
        { ...newTodo, id: `temp-${Date.now()}`, synced: false },
      ]);
      
      return { previous };
    },
    
    onError: (_err, _newTodo, context) => {
      queryClient.setQueryData(['todos'], context?.previous);
    },
    
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });
}
```

## WatermelonDB (SQLite-Based)

Best for apps with large datasets that need complex queries.

```bash
npm install @nozbe/watermelondb @nozbe/with-observables
```

### Schema & Model

```typescript
import { appSchema, tableSchema } from '@nozbe/watermelondb';
import { Model } from '@nozbe/watermelondb';
import { field, date, relation, children } from '@nozbe/watermelondb/decorators';

const schema = appSchema({
  version: 1,
  tables: [
    tableSchema({
      name: 'projects',
      columns: [
        { name: 'name', type: 'string' },
        { name: 'description', type: 'string', isOptional: true },
        { name: 'is_completed', type: 'boolean' },
        { name: 'created_at', type: 'number' },
        { name: 'updated_at', type: 'number' },
      ],
    }),
    tableSchema({
      name: 'tasks',
      columns: [
        { name: 'title', type: 'string' },
        { name: 'is_done', type: 'boolean' },
        { name: 'project_id', type: 'string', isIndexed: true },
        { name: 'created_at', type: 'number' },
      ],
    }),
  ],
});

class Project extends Model {
  static table = 'projects';
  static associations = {
    tasks: { type: 'has_many' as const, foreignKey: 'project_id' },
  };

  @field('name') name!: string;
  @field('description') description!: string;
  @field('is_completed') isCompleted!: boolean;
  @date('created_at') createdAt!: Date;
  @children('tasks') tasks!: any;
}
```

### Sync with Backend

```typescript
import { synchronize } from '@nozbe/watermelondb/sync';

async function syncDatabase() {
  await synchronize({
    database,
    pullChanges: async ({ lastPulledAt }) => {
      const response = await api.pull(lastPulledAt);
      return {
        changes: response.changes,
        timestamp: response.timestamp,
      };
    },
    pushChanges: async ({ changes, lastPulledAt }) => {
      await api.push({ changes, lastPulledAt });
    },
    migrationsEnabledAtVersion: 1,
  });
}
```

## Conflict Resolution Strategies

### Last-Write-Wins (LWW)

```typescript
function resolveConflict<T extends { updatedAt: number }>(
  local: T,
  remote: T
): T {
  return local.updatedAt > remote.updatedAt ? local : remote;
}
```

### Field-Level Merge

```typescript
interface MergeableRecord {
  id: string;
  fields: Record<string, { value: any; updatedAt: number }>;
}

function fieldLevelMerge(local: MergeableRecord, remote: MergeableRecord): MergeableRecord {
  const merged = { ...local };
  
  for (const [key, remoteField] of Object.entries(remote.fields)) {
    const localField = local.fields[key];
    if (!localField || remoteField.updatedAt > localField.updatedAt) {
      merged.fields[key] = remoteField;
    }
  }
  
  return merged;
}
```

### Queue-Based Mutations

```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';

interface QueuedMutation {
  id: string;
  type: 'create' | 'update' | 'delete';
  entity: string;
  payload: any;
  timestamp: number;
  retryCount: number;
}

class MutationQueue {
  private queue: QueuedMutation[] = [];

  async enqueue(mutation: Omit<QueuedMutation, 'id' | 'timestamp' | 'retryCount'>) {
    const entry: QueuedMutation = {
      ...mutation,
      id: generateId(),
      timestamp: Date.now(),
      retryCount: 0,
    };
    this.queue.push(entry);
    await this.persist();
  }

  async flush() {
    const pending = [...this.queue];
    
    for (const mutation of pending) {
      try {
        await this.executeMutation(mutation);
        this.queue = this.queue.filter(m => m.id !== mutation.id);
      } catch (error) {
        mutation.retryCount++;
        if (mutation.retryCount >= 5) {
          // Move to dead-letter queue
          await this.moveToDLQ(mutation);
          this.queue = this.queue.filter(m => m.id !== mutation.id);
        }
      }
    }
    
    await this.persist();
  }

  private async persist() {
    await AsyncStorage.setItem('mutation_queue', JSON.stringify(this.queue));
  }
}
```

## Optimistic UI Patterns

```typescript
function TaskList() {
  const { data: tasks } = useQuery({ queryKey: ['tasks'], queryFn: fetchTasks });
  const toggleTask = useToggleTask(); // mutation with optimistic update

  return (
    <FlatList
      data={tasks}
      renderItem={({ item }) => (
        <TaskRow
          task={item}
          onToggle={() => toggleTask.mutate(item.id)}
          isSyncing={!item.synced}
        />
      )}
    />
  );
}

function TaskRow({ task, onToggle, isSyncing }: TaskRowProps) {
  return (
    <Pressable onPress={onToggle} style={styles.row}>
      <Checkbox checked={task.isDone} />
      <Text style={[styles.title, task.isDone && styles.completed]}>
        {task.title}
      </Text>
      {isSyncing && <SyncIcon style={styles.syncIndicator} />}
    </Pressable>
  );
}
```

## Caching Strategies

| Strategy | Use Case | Library |
|----------|----------|---------|
| **Cache-first** | Read-heavy, rarely changing data | TanStack Query |
| **Network-first** | Always need fresh data, cache fallback | Custom fetch wrapper |
| **Stale-while-revalidate** | Show cached, refresh in background | TanStack Query (default) |
| **Cache-only** | Fully offline-capable sections | WatermelonDB / MMKV |

## Next Steps

- [Firebase & Backend](/docs/firebase-backend/authentication) — real-time sync with Firestore
- [State Management](/docs/state-management/local-global-state) — managing offline state
