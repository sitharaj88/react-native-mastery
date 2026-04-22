import React, { useState } from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import styles from './ExpoSnack.module.css';

interface ExpoSnackProps {
  snackId?: string;
  code?: string;
  name?: string;
  platform?: 'ios' | 'android' | 'web' | 'mydevice';
  preview?: boolean;
  theme?: 'light' | 'dark';
  height?: number;
  sdkVersion?: string;
  dependencies?: string;
}

export default function ExpoSnack({
  snackId,
  code,
  name = 'React Native Training',
  platform = 'web',
  preview = true,
  theme = 'light',
  height = 520,
  sdkVersion = '53.0.0',
  dependencies,
}: ExpoSnackProps) {
  const [loaded, setLoaded] = useState(false);

  const buildEmbedUrl = () => {
    const base = 'https://snack.expo.dev/embedded';
    const params = new URLSearchParams({
      platform,
      preview: String(preview),
      theme,
      name,
      sdkVersion,
      iframeId: snackId ?? Math.random().toString(36).slice(2),
    });
    if (snackId) params.set('snack', snackId);
    if (code) params.set('code', code);
    if (dependencies) params.set('dependencies', dependencies);
    return `${base}?${params.toString()}`;
  };

  return (
    <BrowserOnly fallback={<SnackPlaceholder />}>
      {() => (
        <div className={styles.wrap} style={{ minHeight: height }}>
          {!loaded && <SnackPlaceholder onLaunch={() => setLoaded(true)} />}
          {loaded && (
            <iframe
              src={buildEmbedUrl()}
              className={styles.iframe}
              style={{ height }}
              title={name}
              allow="clipboard-read; clipboard-write; geolocation; camera; microphone"
            />
          )}
        </div>
      )}
    </BrowserOnly>
  );
}

function SnackPlaceholder({ onLaunch }: { onLaunch?: () => void }) {
  return (
    <div className={styles.placeholder}>
      <div className={styles.placeholderIcon} aria-hidden>📱</div>
      <div className={styles.placeholderTitle}>Expo Snack playground</div>
      <p className={styles.placeholderDesc}>
        Runs this example in your browser or on your phone via the Expo Go app. No install required.
      </p>
      {onLaunch && (
        <button type="button" onClick={onLaunch} className={styles.launchBtn}>
          ▶ Launch playground
        </button>
      )}
    </div>
  );
}
