---
sidebar_position: 2
title: Gestures & Drawing
description: Gesture Handler for tap, pan, pinch and Skia for custom drawing
---

# Gestures & Drawing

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

## React Native Gesture Handler

```bash
npm install react-native-gesture-handler
```

### Tap Gesture

```tsx
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';

const TapExample = () => {
  const scale = useSharedValue(1);

  const tapGesture = Gesture.Tap()
    .onBegin(() => { scale.value = withSpring(0.95); })
    .onFinalize(() => { scale.value = withSpring(1); });

  const doubleTapGesture = Gesture.Tap()
    .numberOfTaps(2)
    .onEnd(() => { /* Handle double tap — like/unlike */ });

  const composed = Gesture.Exclusive(doubleTapGesture, tapGesture);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <GestureDetector gesture={composed}>
      <Animated.View style={[styles.card, animatedStyle]}>
        <Text>Tap or Double Tap</Text>
      </Animated.View>
    </GestureDetector>
  );
};
```

### Pan Gesture (Drag)

```tsx
const DraggableCard = () => {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const context = useSharedValue({ x: 0, y: 0 });

  const panGesture = Gesture.Pan()
    .onStart(() => {
      context.value = { x: translateX.value, y: translateY.value };
    })
    .onUpdate((event) => {
      translateX.value = context.value.x + event.translationX;
      translateY.value = context.value.y + event.translationY;
    })
    .onEnd((event) => {
      // Snap back or fling
      translateX.value = withSpring(0);
      translateY.value = withSpring(0);
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
  }));

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={[styles.card, animatedStyle]} />
    </GestureDetector>
  );
};
```

### Pinch to Zoom

```tsx
const ZoomableImage = ({ uri }: { uri: string }) => {
  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);

  const pinchGesture = Gesture.Pinch()
    .onUpdate((event) => {
      scale.value = savedScale.value * event.scale;
    })
    .onEnd(() => {
      savedScale.value = scale.value;
      if (scale.value < 1) {
        scale.value = withSpring(1);
        savedScale.value = 1;
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <GestureDetector gesture={pinchGesture}>
      <Animated.Image source={{ uri }} style={[styles.image, animatedStyle]} />
    </GestureDetector>
  );
};
```

### Swipe-to-Delete

```tsx
const SwipeableRow = ({ item, onDelete }: SwipeableRowProps) => {
  const translateX = useSharedValue(0);
  const DELETE_THRESHOLD = -100;

  const panGesture = Gesture.Pan()
    .activeOffsetX(-10)
    .onUpdate((event) => {
      translateX.value = Math.min(0, event.translationX);
    })
    .onEnd(() => {
      if (translateX.value < DELETE_THRESHOLD) {
        translateX.value = withTiming(-500, {}, () => {
          runOnJS(onDelete)(item.id);
        });
      } else {
        translateX.value = withSpring(0);
      }
    });

  return (
    <View>
      <View style={styles.deleteBackground}>
        <Text style={styles.deleteText}>Delete</Text>
      </View>
      <GestureDetector gesture={panGesture}>
        <Animated.View style={[styles.row, { transform: [{ translateX }] }]}>
          <Text>{item.name}</Text>
        </Animated.View>
      </GestureDetector>
    </View>
  );
};
```

---

## React Native Skia

Custom drawing, shaders, and advanced graphics:

```bash
npm install @shopify/react-native-skia
```

```tsx
import { Canvas, Circle, LinearGradient, Path, vec } from '@shopify/react-native-skia';

const SkiaExample = () => (
  <Canvas style={{ width: 300, height: 300 }}>
    <Circle cx={150} cy={150} r={100}>
      <LinearGradient
        start={vec(50, 50)}
        end={vec(250, 250)}
        colors={['#6C63FF', '#4ECDC4']}
      />
    </Circle>
  </Canvas>
);

// Animated Skia
const AnimatedGradient = () => {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withRepeat(withTiming(1, { duration: 3000 }), -1, true);
  }, []);

  return (
    <Canvas style={{ flex: 1 }}>
      <Circle cx={150} cy={150} r={100}>
        <LinearGradient
          start={vec(0, 0)}
          end={vec(300, 300)}
          colors={['#6C63FF', '#FF6B6B', '#4ECDC4']}
        />
      </Circle>
    </Canvas>
  );
};
```

---

## Key Takeaways

:::info Summary
- **Gesture Handler v2** uses `Gesture` API for composable, declarative gestures
- Combine gestures with `Gesture.Simultaneous`, `Gesture.Exclusive`, `Gesture.Race`
- Use `runOnJS` to call JavaScript functions from the UI thread
- **Skia** enables Canvas-level drawing with GPU acceleration
- Gestures + Reanimated = smooth, 60fps interactive animations
:::

## Next Steps

→ Continue to [Module 9: Native Modules](/docs/09-native-modules/native-integration)
