import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './capstones.module.css';

interface Capstone {
  slug: string;
  emoji: string;
  title: string;
  tagline: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  modules: string[];
  tech: string[];
  description: string;
}

const CAPSTONES: Capstone[] = [
  {
    slug: 'chat-app',
    emoji: '💬',
    title: 'Chat & Messaging App',
    tagline: 'Real-time conversations with presence, typing indicators, and rich media.',
    difficulty: 'Intermediate',
    duration: '3 weeks',
    modules: ['Firebase', 'Push notifications', 'Animations', 'Offline-first'],
    tech: ['Expo Router', 'Firebase Realtime DB', 'FCM', 'Zustand', 'Reanimated'],
    description:
      'Build a production-grade messaging app: auth, 1:1 and group chats, read receipts, presence, push notifications, offline queue, and smooth keyboard handling.',
  },
  {
    slug: 'ecommerce',
    emoji: '🛒',
    title: 'E-Commerce Marketplace',
    tagline: 'Product catalog → cart → payment → order tracking, end to end.',
    difficulty: 'Intermediate',
    duration: '3 weeks',
    modules: ['Navigation', 'State management', 'Networking', 'Forms'],
    tech: ['Expo Router', 'TanStack Query', 'Stripe', 'Zustand', 'React Hook Form'],
    description:
      'Ship a complete storefront: category browsing, search, filters, cart with persistence, address management, checkout, payments via Stripe, and an order-tracking screen.',
  },
  {
    slug: 'fitness-tracker',
    emoji: '💪',
    title: 'Fitness & Habit Tracker',
    tagline: 'Beautiful motion, gestures, and streak logic that feels alive.',
    difficulty: 'Advanced',
    duration: '2 weeks',
    modules: ['Animations', 'Gestures', 'State persistence'],
    tech: ['Reanimated 3', 'Gesture Handler', 'MMKV', 'Skia', 'Victory Native'],
    description:
      'Focus on motion: gesture-driven workout logging, animated rings, shared-element transitions, streak calendar, and a Skia-rendered progress chart.',
  },
  {
    slug: 'travel-companion',
    emoji: '✈️',
    title: 'Travel Companion',
    tagline: 'Offline-first itinerary, maps, and location-aware nudges.',
    difficulty: 'Advanced',
    duration: '3 weeks',
    modules: ['Maps', 'Offline-first', 'Location', 'Background tasks'],
    tech: ['React Native Maps', 'expo-location', 'TanStack Query', 'SQLite', 'Expo Notifications'],
    description:
      'Build a travel app that works without signal: local-first itinerary, offline maps, geofenced reminders, and background location sync.',
  },
  {
    slug: 'streaming-app',
    emoji: '🎬',
    title: 'Streaming App Clone',
    tagline: 'Video playback, downloads, background audio, and Netflix-style UX.',
    difficulty: 'Advanced',
    duration: '3 weeks',
    modules: ['Media', 'Background', 'Animations', 'Native modules'],
    tech: ['expo-av', 'Expo Modules', 'Reanimated 3', 'MMKV', 'CloudFront signed URLs'],
    description:
      'A Netflix-style streaming client: home rail animations, detail screen, HLS playback, download manager, background audio, and Picture-in-Picture.',
  },
];

const LEVEL_CLASS: Record<Capstone['difficulty'], string> = {
  Beginner: styles.levelBeg,
  Intermediate: styles.levelInt,
  Advanced: styles.levelAdv,
};

export default function CapstonesPage() {
  return (
    <Layout
      title="Capstone projects"
      description="Five production-grade capstone apps with step-by-step build guides."
    >
      <div className={styles.page}>
        <header className={styles.hero}>
          <div className={styles.heroInner}>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowDot} /> 5 hands-on builds
            </div>
            <h1 className={styles.title}>Capstone projects</h1>
            <p className={styles.desc}>
              Learning happens when you ship. Each capstone is modeled on real apps — with step-by-step guides,
              architectural decisions, gotchas, and a starter repo. Finish any one and you have a portfolio piece.
            </p>
          </div>
        </header>

        <section className={styles.grid}>
          {CAPSTONES.map((c) => (
            <article key={c.slug} className={styles.card}>
              <div className={styles.cardHead}>
                <div className={styles.cardEmoji}>{c.emoji}</div>
                <div className={styles.cardMeta}>
                  <span className={`${styles.pill} ${LEVEL_CLASS[c.difficulty]}`}>{c.difficulty}</span>
                  <span className={styles.pillMuted}>⏱ {c.duration}</span>
                </div>
              </div>
              <h2 className={styles.cardTitle}>{c.title}</h2>
              <p className={styles.cardTagline}>{c.tagline}</p>
              <p className={styles.cardDesc}>{c.description}</p>

              <div className={styles.cardSection}>
                <div className={styles.cardSectionLabel}>Modules applied</div>
                <div className={styles.chipList}>
                  {c.modules.map((m) => (
                    <span key={m} className={styles.chip}>{m}</span>
                  ))}
                </div>
              </div>

              <div className={styles.cardSection}>
                <div className={styles.cardSectionLabel}>Stack</div>
                <div className={styles.chipList}>
                  {c.tech.map((t) => (
                    <span key={t} className={`${styles.chip} ${styles.chipTech}`}>{t}</span>
                  ))}
                </div>
              </div>

              <Link to={`/capstones/${c.slug}`} className={styles.cardCta}>
                View build guide <span aria-hidden>→</span>
              </Link>
            </article>
          ))}
        </section>
      </div>
    </Layout>
  );
}
