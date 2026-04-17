---
sidebar_position: 1
title: React Performance
description: Memoization, React.memo, FlatList optimization, and image handling
---

# React Performance

<div className="module-info">
  <div className="module-info-item">
    <div className="label">Module</div>
    <div className="value">11 of 13</div>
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

## Preventing Unnecessary Re-renders

### React.memo

```tsx
// Without memo: re-renders every time parent renders
// With memo: only re-renders when props actually change
const ProductCard = React.memo(({ product, onPress }: ProductCardProps) => {
  return (
    <Pressable onPress={() => onPress(product.id)}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <Text>{product.name}</Text>
      <Text>${product.price}</Text>
    </Pressable>
  );
});

// Custom comparison function
const ProductCard = React.memo(
  ({ product, onPress }: ProductCardProps) => { /* ... */ },
  (prevProps, nextProps) => prevProps.product.id === nextProps.product.id
);
```

### useMemo & useCallback

```tsx
const ProductList = ({ products, category }: Props) => {
  // Memoize expensive filtering
  const filteredProducts = useMemo(
    () => products.filter(p => p.category === category).sort((a, b) => b.rating - a.rating),
    [products, category]
  );

  // Stable reference for callbacks passed to child components
  const handlePress = useCallback((id: string) => {
    navigation.navigate('ProductDetail', { productId: id });
  }, [navigation]);

  return (
    <FlatList
      data={filteredProducts}
      renderItem={({ item }) => <ProductCard product={item} onPress={handlePress} />}
      keyExtractor={item => item.id}
    />
  );
};
```

---

## FlatList Optimization

```tsx
const OptimizedList = ({ data }: { data: Product[] }) => {
  const renderItem = useCallback(
    ({ item }: { item: Product }) => <ProductCard product={item} />,
    []
  );

  const keyExtractor = useCallback((item: Product) => item.id, []);

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={keyExtractor}

      // Performance props
      removeClippedSubviews={true}       // Unmount off-screen items
      maxToRenderPerBatch={10}           // Items per render batch
      windowSize={5}                      // Viewport multiplier
      initialNumToRender={10}            // First render count
      updateCellsBatchingPeriod={50}     // Batch update interval (ms)
      getItemLayout={(_, index) => ({    // Skip measurement
        length: ITEM_HEIGHT,
        offset: ITEM_HEIGHT * index,
        index,
      })}

      // Pull to refresh
      refreshing={isRefreshing}
      onRefresh={handleRefresh}

      // Infinite scroll
      onEndReached={loadMore}
      onEndReachedThreshold={0.5}

      // Separators & empty state
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      ListEmptyComponent={<EmptyState />}
    />
  );
};
```

### FlashList — Drop-in FlatList Replacement

```tsx
import { FlashList } from '@shopify/flash-list';

<FlashList
  data={data}
  renderItem={renderItem}
  estimatedItemSize={100}    // Required: estimated item height
  keyExtractor={keyExtractor}
/>
// FlashList recycles cells like native lists — significantly faster for large datasets
```

---

## Image Optimization

```tsx
import FastImage from 'react-native-fast-image';

// FastImage: aggressive caching, priority loading, GIF support
<FastImage
  source={{
    uri: product.image,
    priority: FastImage.priority.high,
    cache: FastImage.cacheControl.immutable,
  }}
  style={styles.image}
  resizeMode={FastImage.resizeMode.cover}
/>

// Expo Image: modern alternative with blurhash placeholders
import { Image } from 'expo-image';

<Image
  source={product.image}
  placeholder={product.blurhash}
  contentFit="cover"
  transition={200}
  style={styles.image}
/>
```

---

## Key Takeaways

:::info Summary
- `React.memo` prevents re-renders when props haven't changed
- `useMemo` for expensive computations, `useCallback` for stable function references
- FlatList: set `getItemLayout`, `removeClippedSubviews`, and tune batch sizes
- **FlashList** is a faster drop-in replacement for FlatList
- Use **FastImage** or **Expo Image** for cached, optimized image loading
:::

## Next Steps

→ Continue to [Runtime Optimization](/docs/11-performance/runtime-optimization)
