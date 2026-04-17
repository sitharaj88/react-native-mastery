---
sidebar_position: 2
title: Core Components
description: View, Text, Image, ScrollView, TextInput, Pressable, StyleSheet, and Flexbox
---

# Core Components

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
    <div className="value">Beginner</div>
  </div>
</div>

## Fundamental Components

### View — The Container

```tsx
import { View, StyleSheet } from 'react-native';

// View is the building block — equivalent to <div>
const Container: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <View style={styles.container}>
    <View style={styles.header}>
      <Text style={styles.title}>Header</Text>
    </View>
    <View style={styles.content}>{children}</View>
    <View style={styles.footer}>
      <Text>Footer</Text>
    </View>
  </View>
);
```

### Text — All Text Content

```tsx
import { Text, StyleSheet } from 'react-native';

const Typography = () => (
  <View>
    <Text style={styles.h1}>Heading 1</Text>
    <Text style={styles.body}>
      Body text with <Text style={styles.bold}>bold</Text> and{' '}
      <Text style={styles.italic}>italic</Text> parts.
    </Text>
    <Text numberOfLines={2} ellipsizeMode="tail">
      Long text that will be truncated after two lines...
    </Text>
    <Text selectable>This text can be selected and copied</Text>
  </View>
);
```

### Image — Display Images

```tsx
import { Image, StyleSheet } from 'react-native';

const ImageExamples = () => (
  <View>
    {/* Local image */}
    <Image source={require('./assets/logo.png')} style={styles.logo} />

    {/* Remote image (must specify dimensions) */}
    <Image
      source={{ uri: 'https://example.com/avatar.jpg' }}
      style={styles.avatar}
      resizeMode="cover"
    />

    {/* With loading indicator */}
    <Image
      source={{ uri: imageUrl }}
      style={styles.photo}
      defaultSource={require('./assets/placeholder.png')}
      onLoadStart={() => setLoading(true)}
      onLoadEnd={() => setLoading(false)}
    />
  </View>
);
```

### Pressable — Touch Interactions

```tsx
import { Pressable, Text, StyleSheet } from 'react-native';

const CustomButton = ({ title, onPress, variant = 'primary' }) => (
  <Pressable
    onPress={onPress}
    style={({ pressed }) => [
      styles.button,
      styles[variant],
      pressed && styles.pressed,
    ]}
    android_ripple={{ color: 'rgba(0,0,0,0.1)' }}
    hitSlop={8} // Expands touch target
  >
    {({ pressed }) => (
      <Text style={[styles.buttonText, pressed && styles.pressedText]}>
        {title}
      </Text>
    )}
  </Pressable>
);
```

---

## StyleSheet & Flexbox

### StyleSheet API

```tsx
import { StyleSheet, Platform } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1 },
      android: { elevation: 4 },
    }),
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
  },
});

// Combining styles
<View style={[styles.container, styles.padded, isActive && styles.active]} />

// Dynamic styles
<View style={[styles.container, { backgroundColor: theme.background }]} />
```

### Flexbox Layout

```tsx
const FlexboxExamples = () => (
  <View style={{ flex: 1 }}>
    {/* Row layout */}
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
      <Text>Left</Text>
      <Text>Center</Text>
      <Text>Right</Text>
    </View>

    {/* Centered content */}
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Centered</Text>
    </View>

    {/* Flex grow */}
    <View style={{ flexDirection: 'row' }}>
      <View style={{ flex: 1, backgroundColor: 'red' }} />
      <View style={{ flex: 2, backgroundColor: 'blue' }} />
      <View style={{ flex: 1, backgroundColor: 'green' }} />
    </View>

    {/* Wrapping */}
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      {tags.map(tag => (
        <View key={tag} style={{ padding: 8, backgroundColor: '#eee', borderRadius: 8 }}>
          <Text>{tag}</Text>
        </View>
      ))}
    </View>
  </View>
);
```

### Flexbox Properties Reference

| Property | Values | Default |
|----------|--------|---------|
| `flexDirection` | `row`, `column`, `row-reverse`, `column-reverse` | `column` |
| `justifyContent` | `flex-start`, `center`, `flex-end`, `space-between`, `space-around`, `space-evenly` | `flex-start` |
| `alignItems` | `flex-start`, `center`, `flex-end`, `stretch`, `baseline` | `stretch` |
| `flexWrap` | `nowrap`, `wrap`, `wrap-reverse` | `nowrap` |
| `gap` | number | `0` |
| `flex` | number | — |
| `alignSelf` | overrides `alignItems` for a specific child | — |

---

## Platform-Specific Styles

```tsx
import { Platform, StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  shadow: {
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
});

// Platform-specific files
// Button.ios.tsx — iOS-specific implementation
// Button.android.tsx — Android-specific implementation
// React Native auto-resolves based on platform
```

---

## Key Takeaways

:::info Summary
- **View** is the container, **Text** for all text, **Image** for media
- **Pressable** is the modern touchable (replaces TouchableOpacity, etc.)
- **StyleSheet.create** for type-checked, optimized styles
- **Flexbox** defaults to `column` direction (unlike CSS `row`)
- Use `Platform.select` for platform-specific styles
- Use `.ios.tsx` / `.android.tsx` file extensions for platform-specific components
:::

## Next Steps

→ Continue to [Lists & Input](/docs/03-react-native-core/lists-and-input)
