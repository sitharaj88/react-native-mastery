---
title: Styling & Responsive Design
sidebar_label: Styling & Responsive
sidebar_position: 5
description: Advanced styling techniques, responsive design, and modern styling libraries for React Native
---

# Styling & Responsive Design

<div className="module-info">
  <div className="module-info-item">
    <div className="label">Duration</div>
    <div className="value">4 Hours</div>
  </div>
  <div className="module-info-item">
    <div className="label">Level</div>
    <div className="value">Intermediate</div>
  </div>
  <div className="module-info-item">
    <div className="label">Prerequisites</div>
    <div className="value">Core Components</div>
  </div>
</div>

## StyleSheet Deep Dive

### Performance Optimization with StyleSheet.create

```typescript
import { StyleSheet, ViewStyle, TextStyle, ImageStyle } from 'react-native';

// ✅ Styles are validated and optimized at creation time
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
    letterSpacing: -0.5,
  },
});

// ✅ Compose multiple styles
<View style={[styles.container, styles.centered, { marginTop: 10 }]} />

// ✅ Conditional styles
<View style={[styles.card, isActive && styles.cardActive]} />

// ✅ StyleSheet.flatten — merge style arrays into single object
const flatStyle = StyleSheet.flatten([styles.container, { padding: 20 }]);

// Absolute fill shortcut
const overlay: ViewStyle = {
  ...StyleSheet.absoluteFillObject,
  backgroundColor: 'rgba(0,0,0,0.5)',
};
```

### Type-Safe Styles

```typescript
type AppStyles = {
  container: ViewStyle;
  title: TextStyle;
  avatar: ImageStyle;
};

const styles = StyleSheet.create<AppStyles>({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 18, fontWeight: '600' },
  avatar: { width: 48, height: 48, borderRadius: 24 },
});
```

## Responsive Design

### useWindowDimensions

```typescript
import { useWindowDimensions, ScaledSize } from 'react-native';

function ResponsiveLayout() {
  const { width, height, fontScale, scale } = useWindowDimensions();
  
  const isTablet = width >= 768;
  const isLandscape = width > height;
  const numColumns = isTablet ? 3 : isLandscape ? 2 : 1;

  return (
    <FlatList
      data={items}
      numColumns={numColumns}
      key={numColumns} // Force re-render when columns change
      renderItem={({ item }) => (
        <View style={{ flex: 1 / numColumns, padding: 8 }}>
          <Card item={item} />
        </View>
      )}
    />
  );
}
```

### Responsive Scaling Utilities

```typescript
import { Dimensions, PixelRatio } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Base design dimensions (e.g., iPhone 14 — 393x852)
const BASE_WIDTH = 393;
const BASE_HEIGHT = 852;

// Scale based on screen width
export function wp(size: number): number {
  return (SCREEN_WIDTH / BASE_WIDTH) * size;
}

// Scale based on screen height  
export function hp(size: number): number {
  return (SCREEN_HEIGHT / BASE_HEIGHT) * size;
}

// Font scaling with PixelRatio normalization
export function fp(size: number): number {
  const scale = SCREEN_WIDTH / BASE_WIDTH;
  const newSize = size * scale;
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
}

// Usage
const styles = StyleSheet.create({
  container: { padding: wp(16) },
  title: { fontSize: fp(24) },
  hero: { height: hp(300) },
});
```

### Platform-Specific Styles

```typescript
import { Platform, StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  shadow: Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
    },
    android: {
      elevation: 4,
    },
    default: {},
  }),
  
  header: {
    paddingTop: Platform.OS === 'ios' ? 44 : 0,
  },
});
```

## Modern Styling Libraries

### NativeWind (Tailwind for React Native)

```bash
npm install nativewind tailwindcss
```

```typescript
// tailwind.config.js
module.exports = {
  content: ['./app/**/*.{js,tsx}', './components/**/*.{js,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { 500: '#4F46E5', 600: '#4338CA' },
      },
    },
  },
};

// Component usage
import { View, Text, Pressable } from 'react-native';

function Card({ title, description }: CardProps) {
  return (
    <View className="bg-white rounded-2xl p-4 shadow-md dark:bg-slate-800">
      <Text className="text-lg font-bold text-slate-900 dark:text-white">
        {title}
      </Text>
      <Text className="text-sm text-slate-500 mt-1 dark:text-slate-400">
        {description}
      </Text>
      <Pressable className="mt-3 bg-brand-500 rounded-xl py-2.5 active:bg-brand-600">
        <Text className="text-white text-center font-semibold">
          Learn More
        </Text>
      </Pressable>
    </View>
  );
}
```

### Tamagui (Universal Design System)

```typescript
import { styled, YStack, Text, Button } from 'tamagui';

const Card = styled(YStack, {
  backgroundColor: '$background',
  borderRadius: '$4',
  padding: '$4',
  shadowColor: '$shadowColor',
  shadowRadius: 8,
  
  variants: {
    elevated: {
      true: { elevation: 4, shadowOpacity: 0.1 },
    },
    size: {
      sm: { padding: '$2' },
      md: { padding: '$4' },
      lg: { padding: '$6' },
    },
  },
});

// Usage with theme tokens
<Card elevated size="md">
  <Text fontSize="$5" fontWeight="700">Title</Text>
</Card>
```

### Unistyles (Stylesheet 2.0)

```typescript
import { createStyleSheet, useStyles } from 'react-native-unistyles';

const stylesheet = createStyleSheet((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.md,
  },
  title: {
    fontSize: theme.typography.h1,
    color: theme.colors.text,
    fontWeight: '700',
  },
}));

function Screen() {
  const { styles } = useStyles(stylesheet);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello</Text>
    </View>
  );
}
```

## Design System Tokens

### Creating a Theme System

```typescript
// theme/tokens.ts
export const colors = {
  light: {
    background: '#FFFFFF',
    surface: '#F8FAFC',
    text: { primary: '#0F172A', secondary: '#64748B', tertiary: '#94A3B8' },
    brand: { 500: '#4F46E5', 600: '#4338CA' },
    success: '#10B981',
    error: '#EF4444',
    warning: '#F59E0B',
    border: '#E2E8F0',
  },
  dark: {
    background: '#0B0F1A',
    surface: '#1E293B',
    text: { primary: '#F1F5F9', secondary: '#94A3B8', tertiary: '#64748B' },
    brand: { 500: '#818CF8', 600: '#6366F1' },
    success: '#34D399',
    error: '#F87171',
    warning: '#FBBF24',
    border: '#334155',
  },
} as const;

export const spacing = {
  xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48,
} as const;

export const typography = {
  h1: { fontSize: 32, lineHeight: 40, fontWeight: '800' as const },
  h2: { fontSize: 24, lineHeight: 32, fontWeight: '700' as const },
  h3: { fontSize: 20, lineHeight: 28, fontWeight: '600' as const },
  body: { fontSize: 16, lineHeight: 24, fontWeight: '400' as const },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '500' as const },
} as const;

export const radii = {
  sm: 8, md: 12, lg: 16, xl: 24, full: 9999,
} as const;
```

### Dark Mode Support

```typescript
import { useColorScheme } from 'react-native';
import { colors } from './tokens';

export function useTheme() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  return {
    colors: isDark ? colors.dark : colors.light,
    isDark,
  };
}

// Usage
function Header() {
  const { colors } = useTheme();
  return (
    <View style={{ backgroundColor: colors.background }}>
      <Text style={{ color: colors.text.primary }}>Title</Text>
    </View>
  );
}
```

## Tablet & Landscape Layouts

```typescript
import { useWindowDimensions } from 'react-native';

type ScreenSize = 'phone' | 'tablet' | 'desktop';

function useScreenSize(): ScreenSize {
  const { width } = useWindowDimensions();
  if (width >= 1024) return 'desktop';
  if (width >= 768) return 'tablet';
  return 'phone';
}

function MasterDetailLayout() {
  const screenSize = useScreenSize();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  if (screenSize === 'phone') {
    // Stack navigation — one screen at a time
    return selectedId
      ? <DetailScreen id={selectedId} onBack={() => setSelectedId(null)} />
      : <ListScreen onSelect={setSelectedId} />;
  }

  // Side-by-side layout for tablet/desktop
  return (
    <View style={{ flexDirection: 'row', flex: 1 }}>
      <View style={{ width: screenSize === 'desktop' ? 360 : 300 }}>
        <ListScreen onSelect={setSelectedId} />
      </View>
      <View style={{ flex: 1, borderLeftWidth: 1, borderColor: '#E2E8F0' }}>
        {selectedId
          ? <DetailScreen id={selectedId} />
          : <EmptyState message="Select an item" />
        }
      </View>
    </View>
  );
}
```

## Safe Area Handling

```typescript
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function ScreenWithSafeArea({ children }: { children: React.ReactNode }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={{
      flex: 1,
      paddingTop: insets.top,
      paddingBottom: insets.bottom,
      paddingLeft: Math.max(insets.left, 16),
      paddingRight: Math.max(insets.right, 16),
    }}>
      {children}
    </View>
  );
}
```

## Next Steps

- [Forms & Validation](/docs/react-native-core/forms-validation) — building production-ready forms
- [Accessibility](/docs/react-native-core/accessibility) — making your styled components accessible
