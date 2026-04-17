---
sidebar_position: 1
title: App Publishing
description: EAS Build, Play Console, App Store Connect, and submission process
---

# App Publishing

<div className="module-info">
  <div className="module-info-item">
    <div className="label">Module</div>
    <div className="value">12 of 13</div>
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

## EAS Build

Expo Application Services — cloud-based native builds:

```bash
npm install -g eas-cli
eas login
eas build:configure
```

### Build Profiles

```json
// eas.json
{
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal",
      "ios": { "simulator": true }
    },
    "preview": {
      "distribution": "internal",
      "android": { "buildType": "apk" },
      "ios": { "enterpriseProvisioning": "adhoc" }
    },
    "production": {
      "android": {
        "buildType": "app-bundle",
        "autoIncrement": true
      },
      "ios": {
        "autoIncrement": true
      }
    }
  }
}
```

### Build Commands

```bash
# Development build (with dev client)
eas build --profile development --platform ios

# Preview build (for testing)
eas build --profile preview --platform all

# Production build
eas build --profile production --platform all

# Check build status
eas build:list
```

---

## EAS Submit

```bash
# Submit to App Store
eas submit --platform ios --latest

# Submit to Google Play
eas submit --platform android --latest

# Auto-submit after build
eas build --profile production --platform all --auto-submit
```

### App Store Connect Preparation

| Requirement | Details |
|-------------|---------|
| **App Icon** | 1024x1024 PNG (no transparency) |
| **Screenshots** | 6.7", 6.5", 5.5" iPhone + iPad |
| **Privacy Policy** | Required URL |
| **App Description** | Up to 4,000 characters |
| **Keywords** | 100 character limit |
| **Support URL** | Required |
| **Age Rating** | Questionnaire-based |

### Google Play Console Preparation

| Requirement | Details |
|-------------|---------|
| **App Icon** | 512x512 PNG |
| **Feature Graphic** | 1024x500 PNG |
| **Screenshots** | Phone, 7" tablet, 10" tablet |
| **Privacy Policy** | Required URL |
| **Content Rating** | IARC questionnaire |
| **Data Safety** | Data collection disclosure |

---

## App Signing

```bash
# Android: EAS manages signing keys by default
# Or use your own keystore
eas credentials

# iOS: EAS manages certificates and provisioning profiles
# Or use your own Apple Developer account certs
eas credentials --platform ios
```

---

## Pre-Launch Checklist

- [ ] App icon and splash screen
- [ ] All screenshots for required device sizes
- [ ] Privacy policy URL
- [ ] App description and keywords
- [ ] Version number and build number
- [ ] ProGuard/R8 enabled for Android (automatic with EAS)
- [ ] Bitcode enabled for iOS (if required)
- [ ] Remove all console.log statements
- [ ] Test on physical devices (both platforms)
- [ ] Performance profiling complete
- [ ] Crashlytics / error monitoring enabled
- [ ] Analytics events verified

---

## Key Takeaways

:::info Summary
- **EAS Build** eliminates the need for local Xcode/Android Studio builds
- Use build profiles: development → preview → production
- **EAS Submit** automates store submission
- Prepare store assets early (icons, screenshots, descriptions)
- Both stores require privacy policies and data safety disclosures
:::

## Next Steps

→ Continue to [Operations](/docs/12-publishing-deployment/operations)
