---
sidebar_position: 2
title: Device Features
description: Camera, Maps, Location, Biometric Auth, and Bluetooth BLE
---

# Device Features

<div className="module-info">
  <div className="module-info-item">
    <div className="label">Module</div>
    <div className="value">9 of 13</div>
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

## Camera

```typescript
// expo-camera
import { CameraView, useCameraPermissions } from 'expo-camera';

const CameraScreen = () => {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);

  const takePicture = async () => {
    const photo = await cameraRef.current?.takePictureAsync({ quality: 0.8 });
    if (photo) processPhoto(photo.uri);
  };

  if (!permission?.granted) {
    return <Button title="Grant Camera Access" onPress={requestPermission} />;
  }

  return (
    <CameraView ref={cameraRef} style={{ flex: 1 }} facing="back">
      <Pressable onPress={takePicture} style={styles.captureButton} />
    </CameraView>
  );
};

// Image picker
import * as ImagePicker from 'expo-image-picker';

const pickImage = async () => {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.8,
  });
  if (!result.canceled) return result.assets[0].uri;
};
```

---

## Maps & Location

```typescript
// react-native-maps
import MapView, { Marker, Region } from 'react-native-maps';

const MapScreen = () => {
  const [region, setRegion] = useState<Region>({
    latitude: 13.0827,
    longitude: 80.2707,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  });

  return (
    <MapView
      style={{ flex: 1 }}
      region={region}
      onRegionChangeComplete={setRegion}
      showsUserLocation
    >
      {markers.map(marker => (
        <Marker
          key={marker.id}
          coordinate={{ latitude: marker.lat, longitude: marker.lng }}
          title={marker.title}
        />
      ))}
    </MapView>
  );
};

// Location services
import * as Location from 'expo-location';

const getCurrentLocation = async () => {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') throw new Error('Permission denied');

  const location = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
  return { latitude: location.coords.latitude, longitude: location.coords.longitude };
};

// Background location
const startBackgroundTracking = async () => {
  await Location.startLocationUpdatesAsync('BACKGROUND_LOCATION', {
    accuracy: Location.Accuracy.Balanced,
    distanceInterval: 100, // meters
    timeInterval: 60000,   // 1 minute
  });
};
```

---

## Biometric Authentication

```typescript
import * as LocalAuthentication from 'expo-local-authentication';

const authenticateWithBiometrics = async () => {
  const hasHardware = await LocalAuthentication.hasHardwareAsync();
  const isEnrolled = await LocalAuthentication.isEnrolledAsync();

  if (!hasHardware || !isEnrolled) {
    return { success: false, error: 'Biometrics not available' };
  }

  const result = await LocalAuthentication.authenticateAsync({
    promptMessage: 'Authenticate to continue',
    cancelLabel: 'Cancel',
    fallbackLabel: 'Use Passcode',
    disableDeviceFallback: false,
  });

  return result;
};

const supportedTypes = await LocalAuthentication.supportedAuthenticationTypesAsync();
// [AuthenticationType.FINGERPRINT, AuthenticationType.FACIAL_RECOGNITION]
```

---

## Bluetooth BLE

```typescript
import { BleManager } from 'react-native-ble-plx';

const manager = new BleManager();

const scanForDevices = () => {
  manager.startDeviceScan(null, null, (error, device) => {
    if (error) { console.error(error); return; }
    if (device?.name?.includes('MyDevice')) {
      manager.stopDeviceScan();
      connectToDevice(device);
    }
  });
};

const connectToDevice = async (device) => {
  const connected = await device.connect();
  const discovered = await connected.discoverAllServicesAndCharacteristics();
  // Read/write characteristics
};
```

---

## Key Takeaways

:::info Summary
- Always request permissions before accessing device features
- Use Expo libraries (`expo-camera`, `expo-location`) for managed workflow
- Maps: `react-native-maps` for Google/Apple Maps
- Biometrics: Face ID, Touch ID, and fingerprint with fallback to passcode
- BLE: `react-native-ble-plx` for Bluetooth Low Energy devices
:::

## Next Steps

→ Continue to [Platform Features](/docs/09-native-modules/platform-features)
