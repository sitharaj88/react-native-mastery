---
sidebar_position: 3
title: Lists & Input
description: FlatList, SectionList, TextInput, keyboard handling, and React Hook Form
---

# Lists & Input

<div className="module-info">
  <div className="module-info-item">
    <div className="label">Module</div>
    <div className="value">3 of 13</div>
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

## FlatList

The primary component for rendering performant, scrollable lists:

```tsx
import { FlatList, RefreshControl } from 'react-native';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
}

const ProductList = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const renderItem = useCallback(({ item }: { item: Product }) => (
    <ProductCard product={item} />
  ), []);

  const keyExtractor = useCallback((item: Product) => item.id, []);

  const handleEndReached = useCallback(() => {
    loadMoreProducts();
  }, []);

  return (
    <FlatList
      data={products}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      // Performance
      removeClippedSubviews
      maxToRenderPerBatch={10}
      windowSize={5}
      initialNumToRender={10}
      getItemLayout={(_, index) => ({
        length: ITEM_HEIGHT,
        offset: ITEM_HEIGHT * index,
        index,
      })}
      // Pull to refresh
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
      // Infinite scroll
      onEndReached={handleEndReached}
      onEndReachedThreshold={0.5}
      ListFooterComponent={loading ? <ActivityIndicator /> : null}
      // Empty state
      ListEmptyComponent={<EmptyState message="No products found" />}
      // Header
      ListHeaderComponent={<SearchBar />}
      // Separators
      ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
    />
  );
};
```

### SectionList

```tsx
import { SectionList } from 'react-native';

const sections = [
  { title: 'Electronics', data: electronicsProducts },
  { title: 'Clothing', data: clothingProducts },
  { title: 'Books', data: bookProducts },
];

<SectionList
  sections={sections}
  renderItem={({ item }) => <ProductCard product={item} />}
  renderSectionHeader={({ section }) => (
    <Text style={styles.sectionHeader}>{section.title}</Text>
  )}
  keyExtractor={item => item.id}
  stickySectionHeadersEnabled
/>
```

---

## TextInput & Forms

```tsx
import { TextInput, KeyboardAvoidingView, Platform } from 'react-native';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const passwordRef = useRef<TextInput>(null);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="Email"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="next"
        onSubmitEditing={() => passwordRef.current?.focus()}
        textContentType="emailAddress"
        autoComplete="email"
      />
      <TextInput
        ref={passwordRef}
        value={password}
        onChangeText={setPassword}
        placeholder="Password"
        secureTextEntry
        returnKeyType="done"
        onSubmitEditing={handleLogin}
        textContentType="password"
        autoComplete="password"
      />
    </KeyboardAvoidingView>
  );
};
```

### React Hook Form Integration

```tsx
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

type FormData = z.infer<typeof schema>;

const SignUpForm = () => {
  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', password: '' },
  });

  const onSubmit = async (data: FormData) => {
    await signUp(data);
  };

  return (
    <View>
      <Controller
        control={control}
        name="name"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            placeholder="Full Name"
          />
        )}
      />
      {errors.name && <Text style={styles.error}>{errors.name.message}</Text>}

      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            placeholder="Email"
            keyboardType="email-address"
          />
        )}
      />
      {errors.email && <Text style={styles.error}>{errors.email.message}</Text>}

      <Pressable onPress={handleSubmit(onSubmit)} disabled={isSubmitting}>
        <Text>{isSubmitting ? 'Signing up...' : 'Sign Up'}</Text>
      </Pressable>
    </View>
  );
};
```

---

## Keyboard Handling

```tsx
import { Keyboard, TouchableWithoutFeedback } from 'react-native';

// Dismiss keyboard on tap outside
const DismissKeyboard: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    {children}
  </TouchableWithoutFeedback>
);

// Listen to keyboard events
useEffect(() => {
  const showSub = Keyboard.addListener('keyboardDidShow', (e) => {
    setKeyboardHeight(e.endCoordinates.height);
  });
  const hideSub = Keyboard.addListener('keyboardDidHide', () => {
    setKeyboardHeight(0);
  });

  return () => {
    showSub.remove();
    hideSub.remove();
  };
}, []);
```

---

## Key Takeaways

:::info Summary
- **FlatList** for performant lists with virtualization
- Always provide `keyExtractor` and consider `getItemLayout` for fixed-height items
- Use `KeyboardAvoidingView` for forms
- **React Hook Form + Zod** for enterprise-grade form validation
- `removeClippedSubviews` and `windowSize` for list performance
:::

## Next Steps

→ Continue to [Platform APIs](/docs/03-react-native-core/platform-apis)
