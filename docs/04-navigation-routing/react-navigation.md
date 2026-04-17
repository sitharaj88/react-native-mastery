---
sidebar_position: 1
title: React Navigation
description: Stack, Tab, and Drawer navigators with TypeScript and deep linking
---

# React Navigation

<div className="module-info">
  <div className="module-info-item">
    <div className="label">Module</div>
    <div className="value">4 of 13</div>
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

## Setup & Configuration

```bash
npm install @react-navigation/native @react-navigation/native-stack
npm install @react-navigation/bottom-tabs @react-navigation/drawer
npm install react-native-screens react-native-safe-area-context
```

### Type-Safe Navigation

```tsx
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Define param list for type safety
type RootStackParamList = {
  Home: undefined;
  Profile: { userId: string };
  Settings: undefined;
  ProductDetail: { productId: string; title: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const App = () => (
  <NavigationContainer>
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={({ route }) => ({ title: route.params.title })}
      />
    </Stack.Navigator>
  </NavigationContainer>
);
```

---

## Stack Navigator

```tsx
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

const HomeScreen = ({ navigation }: HomeScreenProps) => {
  return (
    <View>
      <Pressable onPress={() => navigation.navigate('Profile', { userId: '123' })}>
        <Text>Go to Profile</Text>
      </Pressable>

      <Pressable onPress={() => navigation.push('ProductDetail', {
        productId: 'abc',
        title: 'iPhone 15',
      })}>
        <Text>View Product</Text>
      </Pressable>
    </View>
  );
};

type ProfileScreenProps = NativeStackScreenProps<RootStackParamList, 'Profile'>;

const ProfileScreen = ({ route, navigation }: ProfileScreenProps) => {
  const { userId } = route.params; // Type-safe!

  return (
    <View>
      <Text>User: {userId}</Text>
      <Pressable onPress={() => navigation.goBack()}>
        <Text>Go Back</Text>
      </Pressable>
    </View>
  );
};
```

---

## Bottom Tab Navigator

```tsx
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

type TabParamList = {
  HomeTab: undefined;
  SearchTab: undefined;
  CartTab: undefined;
  ProfileTab: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

const TabNavigator = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ focused, color, size }) => {
        const icons: Record<string, string> = {
          HomeTab: focused ? 'home' : 'home-outline',
          SearchTab: focused ? 'search' : 'search-outline',
          CartTab: focused ? 'cart' : 'cart-outline',
          ProfileTab: focused ? 'person' : 'person-outline',
        };
        return <Icon name={icons[route.name]} size={size} color={color} />;
      },
      tabBarActiveTintColor: '#6C63FF',
      tabBarInactiveTintColor: '#999',
      headerShown: false,
    })}
  >
    <Tab.Screen name="HomeTab" component={HomeStack} options={{ title: 'Home' }} />
    <Tab.Screen name="SearchTab" component={SearchScreen} options={{ title: 'Search' }} />
    <Tab.Screen
      name="CartTab"
      component={CartScreen}
      options={{
        title: 'Cart',
        tabBarBadge: cartItemCount > 0 ? cartItemCount : undefined,
      }}
    />
    <Tab.Screen name="ProfileTab" component={ProfileStack} options={{ title: 'Profile' }} />
  </Tab.Navigator>
);
```

---

## Drawer Navigator

```tsx
import { createDrawerNavigator } from '@react-navigation/drawer';

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => (
  <Drawer.Navigator
    drawerContent={(props) => <CustomDrawerContent {...props} />}
    screenOptions={{
      drawerActiveTintColor: '#6C63FF',
      drawerType: 'slide',
    }}
  >
    <Drawer.Screen name="Dashboard" component={DashboardScreen} />
    <Drawer.Screen name="Orders" component={OrdersScreen} />
    <Drawer.Screen name="Settings" component={SettingsScreen} />
  </Drawer.Navigator>
);
```

---

## Navigation Params & Deep Linking

```tsx
// Deep linking configuration
const linking = {
  prefixes: ['myapp://', 'https://myapp.com'],
  config: {
    screens: {
      Home: '',
      Profile: 'user/:userId',
      ProductDetail: 'product/:productId',
      Settings: 'settings',
    },
  },
};

<NavigationContainer linking={linking} fallback={<ActivityIndicator />}>
  <Stack.Navigator>{/* ... */}</Stack.Navigator>
</NavigationContainer>

// Now these URLs work:
// myapp://user/123 → Profile screen with userId: '123'
// https://myapp.com/product/abc → ProductDetail with productId: 'abc'
```

---

## Key Takeaways

:::info Summary
- Always define `ParamList` types for type-safe navigation
- Use `NativeStackNavigator` for the best performance
- Bottom tabs for primary navigation, drawer for secondary
- Configure deep linking early for URL-based navigation
- Use `navigation.push` for duplicate screens, `navigate` for unique ones
:::

## Next Steps

→ Continue to [Advanced Navigation](/docs/04-navigation-routing/advanced-navigation)
