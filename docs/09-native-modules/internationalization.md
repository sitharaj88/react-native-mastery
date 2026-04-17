---
title: Internationalization & Localization
sidebar_label: Internationalization
sidebar_position: 5
description: Multi-language support with react-i18next, RTL layouts, Intl API, pluralization, and locale-aware formatting
---

# Internationalization & Localization

<div className="module-info">
  <div className="module-info-item">
    <div className="label">Duration</div>
    <div className="value">3 Hours</div>
  </div>
  <div className="module-info-item">
    <div className="label">Level</div>
    <div className="value">Intermediate</div>
  </div>
  <div className="module-info-item">
    <div className="label">Prerequisites</div>
    <div className="value">React Native Core, State Management</div>
  </div>
</div>

## i18n Setup with react-i18next

```bash
npm install i18next react-i18next @formatjs/intl-locale @formatjs/intl-pluralrules
```

### Configuration

```typescript
// i18n/index.ts
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { getLocales } from 'react-native-localize';

import en from './locales/en.json';
import es from './locales/es.json';
import ar from './locales/ar.json';
import ja from './locales/ja.json';

const deviceLocale = getLocales()[0]?.languageCode ?? 'en';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      es: { translation: es },
      ar: { translation: ar },
      ja: { translation: ja },
    },
    lng: deviceLocale,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    },
  });

export default i18n;
```

### Translation Files

```json
// i18n/locales/en.json
{
  "common": {
    "welcome": "Welcome, {{name}}!",
    "loading": "Loading...",
    "error": "Something went wrong",
    "retry": "Try Again",
    "cancel": "Cancel",
    "save": "Save",
    "delete": "Delete"
  },
  "auth": {
    "signIn": "Sign In",
    "signUp": "Create Account",
    "forgotPassword": "Forgot Password?",
    "email": "Email Address",
    "password": "Password"
  },
  "cart": {
    "title": "Shopping Cart",
    "empty": "Your cart is empty",
    "itemCount_one": "{{count}} item",
    "itemCount_other": "{{count}} items",
    "total": "Total: {{amount}}",
    "checkout": "Proceed to Checkout"
  },
  "orders": {
    "status": {
      "pending": "Pending",
      "shipped": "Shipped",
      "delivered": "Delivered",
      "cancelled": "Cancelled"
    }
  }
}
```

```json
// i18n/locales/es.json
{
  "common": {
    "welcome": "¡Bienvenido, {{name}}!",
    "loading": "Cargando...",
    "error": "Algo salió mal",
    "retry": "Intentar de nuevo",
    "cancel": "Cancelar",
    "save": "Guardar",
    "delete": "Eliminar"
  },
  "auth": {
    "signIn": "Iniciar Sesión",
    "signUp": "Crear Cuenta",
    "forgotPassword": "¿Olvidaste tu contraseña?",
    "email": "Correo Electrónico",
    "password": "Contraseña"
  },
  "cart": {
    "title": "Carrito de Compras",
    "empty": "Tu carrito está vacío",
    "itemCount_one": "{{count}} artículo",
    "itemCount_other": "{{count}} artículos",
    "total": "Total: {{amount}}",
    "checkout": "Proceder al Pago"
  }
}
```

## Using Translations

### useTranslation Hook

```typescript
import { useTranslation } from 'react-i18next';

function CartScreen() {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('cart.title')}</Text>
      
      {/* Interpolation */}
      <Text>{t('common.welcome', { name: user.firstName })}</Text>
      
      {/* Pluralization */}
      <Text>{t('cart.itemCount', { count: items.length })}</Text>
      
      {/* Formatted currency */}
      <Text>{t('cart.total', { amount: formatCurrency(total) })}</Text>
      
      <Button title={t('cart.checkout')} onPress={onCheckout} />
    </View>
  );
}
```

### Trans Component (Rich Text)

```typescript
import { Trans } from 'react-i18next';

// Translation key: "Welcome to <bold>React Native</bold> Training"
<Trans i18nKey="welcome.richText">
  Welcome to <Text style={{ fontWeight: '700' }}>React Native</Text> Training
</Trans>
```

## RTL Layout Support

### Enabling RTL

```typescript
import { I18nManager } from 'react-native';
import RNRestart from 'react-native-restart';

async function setLanguage(langCode: string) {
  const isRTL = ['ar', 'he', 'fa', 'ur'].includes(langCode);
  
  if (I18nManager.isRTL !== isRTL) {
    I18nManager.allowRTL(isRTL);
    I18nManager.forceRTL(isRTL);
    // App must restart for RTL changes to take effect
    RNRestart.restart();
  }
  
  await i18n.changeLanguage(langCode);
}
```

### RTL-Aware Styles

```typescript
import { I18nManager, StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row', // Automatically flips in RTL
  },
  
  // Use 'Start' and 'End' instead of 'Left' and 'Right'
  label: {
    textAlign: 'left', // Use I18nManager.isRTL ? 'right' : 'left' for manual control
    paddingStart: 16,   // ✅ RTL-aware (paddingLeft in LTR, paddingRight in RTL)
    marginEnd: 8,       // ✅ RTL-aware
  },
  
  // Icons that need manual flipping
  backArrow: {
    transform: [{ scaleX: I18nManager.isRTL ? -1 : 1 }],
  },
});
```

### RTL-Aware Components

```typescript
function DirectionalIcon({ name, size, color }: IconProps) {
  const needsFlip = ['arrow-back', 'chevron-right', 'arrow-forward'].includes(name);
  
  return (
    <Icon
      name={name}
      size={size}
      color={color}
      style={needsFlip && I18nManager.isRTL ? { transform: [{ scaleX: -1 }] } : undefined}
    />
  );
}
```

## Locale-Aware Formatting

### Date & Time

```typescript
function formatDate(date: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

function formatTime(date: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    hour12: locale.startsWith('en'),
  }).format(date);
}

function formatRelativeTime(date: Date, locale: string): string {
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
  const diffMs = date.getTime() - Date.now();
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
  
  if (Math.abs(diffDays) < 1) {
    const diffHours = Math.round(diffMs / (1000 * 60 * 60));
    return rtf.format(diffHours, 'hour');
  }
  return rtf.format(diffDays, 'day');
}

// "2 days ago", "hace 2 días", "قبل يومين"
```

### Numbers & Currency

```typescript
function formatNumber(value: number, locale: string): string {
  return new Intl.NumberFormat(locale).format(value);
}
// 1234567 → "1,234,567" (en) / "1.234.567" (de) / "١٬٢٣٤٬٥٦٧" (ar)

function formatCurrency(amount: number, currency: string, locale: string): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount);
}
// 99.99, 'USD', 'en-US' → "$99.99"
// 99.99, 'EUR', 'de-DE' → "99,99 €"
// 99.99, 'JPY', 'ja-JP' → "￥100"

function formatPercent(value: number, locale: string): string {
  return new Intl.NumberFormat(locale, {
    style: 'percent',
    minimumFractionDigits: 1,
  }).format(value);
}
```

## Language Switcher

```typescript
function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
  ];

  const handleChange = async (langCode: string) => {
    await setLanguage(langCode);
    // Persist preference
    await AsyncStorage.setItem('preferred_language', langCode);
  };

  return (
    <View style={styles.languageList}>
      {languages.map((lang) => (
        <Pressable
          key={lang.code}
          style={[
            styles.languageItem,
            i18n.language === lang.code && styles.languageItemActive,
          ]}
          onPress={() => handleChange(lang.code)}
          accessibilityRole="radio"
          accessibilityState={{ checked: i18n.language === lang.code }}
          accessibilityLabel={lang.name}
        >
          <Text style={styles.flag}>{lang.flag}</Text>
          <Text style={styles.langName}>{lang.name}</Text>
          {i18n.language === lang.code && <CheckIcon />}
        </Pressable>
      ))}
    </View>
  );
}
```

## Pluralization Rules

```json
// English: one/other
{
  "message_one": "{{count}} new message",
  "message_other": "{{count}} new messages"
}

// Arabic: zero/one/two/few/many/other
{
  "message_zero": "لا رسائل جديدة",
  "message_one": "رسالة جديدة واحدة",
  "message_two": "رسالتان جديدتان",
  "message_few": "{{count}} رسائل جديدة",
  "message_many": "{{count}} رسالة جديدة",
  "message_other": "{{count}} رسالة جديدة"
}
```

## Next Steps

- [Push Notifications](/docs/native-modules/push-notifications) — localizing notification content
- [Publishing](/docs/publishing-deployment/app-publishing) — app store localization
