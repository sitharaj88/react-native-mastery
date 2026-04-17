---
sidebar_position: 1
title: Animations
description: Animated API, Reanimated 3, Layout Animations, and Lottie
---

# Animations

<div className="module-info">
  <div className="module-info-item">
    <div className="label">Module</div>
    <div className="value">8 of 13</div>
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

## Built-in Animated API

```tsx
import { Animated, Easing } from 'react-native';

const FadeInView = ({ children }: { children: React.ReactNode }) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.spring(translateY, {
        toValue: 0,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View style={{ opacity, transform: [{ translateY }] }}>
      {children}
    </Animated.View>
  );
};
```

---

## Reanimated 3

The **industry standard** for production animations — runs on the UI thread for 60fps:

```bash
npm install react-native-reanimated
```

### Shared Values & Animated Styles

```tsx
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withRepeat,
  withSequence,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';

const AnimatedCard = () => {
  const scale = useSharedValue(1);
  const rotation = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { rotateZ: `${rotation.value}deg` },
    ],
  }));

  const handlePress = () => {
    scale.value = withSequence(
      withSpring(0.95),
      withSpring(1.05),
      withSpring(1)
    );
  };

  return (
    <Animated.View style={[styles.card, animatedStyle]}>
      <Pressable onPress={handlePress}>
        <Text>Tap me!</Text>
      </Pressable>
    </Animated.View>
  );
};
```

### Scroll-Based Animations

```tsx
const ParallaxHeader = () => {
  const scrollY = useSharedValue(0);

  const headerStyle = useAnimatedStyle(() => ({
    height: interpolate(scrollY.value, [0, 200], [300, 80], Extrapolation.CLAMP),
    opacity: interpolate(scrollY.value, [0, 150], [1, 0.3], Extrapolation.CLAMP),
  }));

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  return (
    <View style={{ flex: 1 }}>
      <Animated.View style={[styles.header, headerStyle]}>
        <Text>Parallax Header</Text>
      </Animated.View>
      <Animated.ScrollView onScroll={scrollHandler} scrollEventThrottle={16}>
        {/* Content */}
      </Animated.ScrollView>
    </View>
  );
};
```

---

## Layout Animations

```tsx
import Animated, { FadeIn, FadeOut, SlideInRight, Layout } from 'react-native-reanimated';

const AnimatedList = ({ items }: { items: Item[] }) => (
  <View>
    {items.map((item, index) => (
      <Animated.View
        key={item.id}
        entering={SlideInRight.delay(index * 100).springify()}
        exiting={FadeOut.duration(200)}
        layout={Layout.springify()}
      >
        <ItemCard item={item} />
      </Animated.View>
    ))}
  </View>
);

// Keyframe animations
import { Keyframe } from 'react-native-reanimated';

const bounceIn = new Keyframe({
  0: { transform: [{ scale: 0 }], opacity: 0 },
  50: { transform: [{ scale: 1.2 }], opacity: 0.7 },
  100: { transform: [{ scale: 1 }], opacity: 1 },
});

<Animated.View entering={bounceIn.duration(600)}>
  <Badge count={notificationCount} />
</Animated.View>
```

---

## Lottie Animations

```tsx
import LottieView from 'lottie-react-native';

const SuccessAnimation = ({ onFinish }: { onFinish: () => void }) => (
  <LottieView
    source={require('./animations/success.json')}
    autoPlay
    loop={false}
    onAnimationFinish={onFinish}
    style={{ width: 200, height: 200 }}
  />
);

// Controlled animation
const LoadingAnimation = () => {
  const animationRef = useRef<LottieView>(null);

  useEffect(() => {
    animationRef.current?.play(30, 120); // Play frames 30-120
  }, []);

  return (
    <LottieView
      ref={animationRef}
      source={require('./animations/loading.json')}
      style={{ width: 100, height: 100 }}
    />
  );
};
```

---

## Key Takeaways

:::info Summary
- **Reanimated 3** runs animations on the UI thread for 60fps performance
- `useSharedValue` + `useAnimatedStyle` is the core pattern
- Layout animations handle list additions/removals automatically
- **Lottie** for complex designer-created animations (After Effects → JSON)
- Always use `useNativeDriver: true` with the built-in Animated API
:::

## Next Steps

→ Continue to [Gestures & Drawing](/docs/08-animations-gestures/gestures-drawing)
