import React from 'react';
import styles from './DeviceFrame.module.css';

interface DeviceFrameProps {
  device?: 'iphone' | 'android' | 'tablet';
  src?: string;
  alt?: string;
  caption?: string;
  children?: React.ReactNode;
  colorMode?: 'light' | 'dark';
}

export default function DeviceFrame({
  device = 'iphone',
  src,
  alt = '',
  caption,
  children,
  colorMode = 'light',
}: DeviceFrameProps) {
  return (
    <figure className={`${styles.figure} ${styles[colorMode]}`}>
      <div className={`${styles.device} ${styles[device]}`}>
        {device === 'iphone' && <span className={styles.notch} aria-hidden />}
        {device === 'iphone' && <span className={styles.islandIndicator} aria-hidden />}
        {device === 'android' && <span className={styles.androidCamera} aria-hidden />}
        <div className={styles.screen}>
          {src ? <img src={src} alt={alt} className={styles.img} /> : children}
        </div>
        {device === 'iphone' && <span className={styles.homeBar} aria-hidden />}
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
