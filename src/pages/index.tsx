import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

const modules = [
  {
    num: 1,
    title: 'JavaScript & TypeScript Foundation',
    desc: 'ES6+ essentials, advanced patterns, TypeScript generics, utility types, and React integration with strong typing.',
    weeks: '3 Weeks',
    topics: '4 Topics',
    link: '/docs/01-javascript-typescript/es6-essentials',
  },
  {
    num: 2,
    title: 'React Fundamentals',
    desc: 'Components, JSX, hooks ecosystem, Context API, custom hooks, and advanced composition patterns.',
    weeks: '2 Weeks',
    topics: '2 Topics',
    link: '/docs/02-react-fundamentals/core-concepts',
  },
  {
    num: 3,
    title: 'React Native Core',
    desc: 'Bridge & JSI architecture, Fabric renderer, core components, StyleSheet, Flexbox, and platform APIs.',
    weeks: '4 Weeks',
    topics: '4 Topics',
    link: '/docs/03-react-native-core/architecture',
  },
  {
    num: 4,
    title: 'Navigation & Routing',
    desc: 'React Navigation stack/tab/drawer, Expo Router, deep linking, authentication flows, and transitions.',
    weeks: '2 Weeks',
    topics: '2 Topics',
    link: '/docs/04-navigation-routing/react-navigation',
  },
  {
    num: 5,
    title: 'State Management',
    desc: 'Redux Toolkit, RTK Query, Zustand, Jotai, TanStack Query, MMKV, AsyncStorage, and XState.',
    weeks: '3 Weeks',
    topics: '3 Topics',
    link: '/docs/05-state-management/local-global-state',
  },
  {
    num: 6,
    title: 'Networking & API Integration',
    desc: 'REST with Axios, GraphQL with Apollo, RTK Query, WebSocket, offline-first patterns, and image uploads.',
    weeks: '2 Weeks',
    topics: '2 Topics',
    link: '/docs/06-networking-api/rest-graphql',
  },
  {
    num: 7,
    title: 'Firebase & Backend Services',
    desc: 'Authentication, Firestore, Cloud Storage, push notifications, analytics, Crashlytics, Supabase & Appwrite.',
    weeks: '3 Weeks',
    topics: '3 Topics',
    link: '/docs/07-firebase-backend/authentication',
  },
  {
    num: 8,
    title: 'Animations & Gestures',
    desc: 'Animated API, Reanimated 3, layout animations, Lottie, Gesture Handler, and Skia for custom drawing.',
    weeks: '2 Weeks',
    topics: '2 Topics',
    link: '/docs/08-animations-gestures/animations',
  },
  {
    num: 9,
    title: 'Native Modules & Advanced',
    desc: 'Bridging Swift/Kotlin, Turbo Modules, Fabric Components, camera, maps, biometrics, and BLE.',
    weeks: '3 Weeks',
    topics: '3 Topics',
    link: '/docs/09-native-modules/native-integration',
  },
  {
    num: 10,
    title: 'Testing & Quality Assurance',
    desc: 'Jest, React Native Testing Library, Detox, Maestro E2E, ESLint, Prettier, Husky, and CI/CD pipelines.',
    weeks: '2 Weeks',
    topics: '2 Topics',
    link: '/docs/10-testing-qa/unit-testing',
  },
  {
    num: 11,
    title: 'Performance Optimization',
    desc: 'Memoization strategies, FlatList tuning, image optimization, Hermes engine, and bundle analysis.',
    weeks: '2 Weeks',
    topics: '2 Topics',
    link: '/docs/11-performance/react-performance',
  },
  {
    num: 12,
    title: 'Publishing & Deployment',
    desc: 'EAS Build/Submit/Update, Play Console, App Store Connect, OTA updates, Sentry, and Crashlytics.',
    weeks: '2 Weeks',
    topics: '2 Topics',
    link: '/docs/12-publishing-deployment/app-publishing',
  },
  {
    num: 13,
    title: 'Advanced & Trending Topics',
    desc: 'New Architecture deep dive, Expo Modules API, React Native for Web, Desktop, TV, AI integration.',
    weeks: '2 Weeks',
    topics: '2 Topics',
    link: '/docs/13-advanced-topics/new-architecture',
  },
];

const features = [
  {icon: '🏢', title: 'Enterprise-Ready', desc: 'Battle-tested patterns and architectures used by Fortune 500 companies building production mobile apps.'},
  {icon: '📱', title: 'Cross-Platform', desc: 'Single codebase targeting iOS, Android, Web, Desktop, and TV with platform-specific optimizations.'},
  {icon: '⚡', title: 'New Architecture', desc: 'Complete coverage of JSI, Fabric, Turbo Modules, and Codegen — React Native\'s revolutionary new engine.'},
  {icon: '🧪', title: 'Testing First', desc: 'Unit, integration, and E2E testing with Jest, RNTL, Detox, and Maestro for bulletproof quality.'},
  {icon: '🚀', title: 'CI/CD & DevOps', desc: 'GitHub Actions, EAS Build, OTA updates, monitoring with Sentry, and automated deployment pipelines.'},
  {icon: '🎯', title: 'Design Patterns', desc: 'Clean Architecture, MVVM, Repository pattern, dependency injection, and scalable state management.'},
];

const techStack = [
  'JavaScript', 'TypeScript', 'React', 'React Native', 'Expo',
  'Redux Toolkit', 'Zustand', 'TanStack Query', 'React Navigation',
  'Expo Router', 'Reanimated 3', 'Gesture Handler', 'Skia',
  'Firebase', 'Supabase', 'Apollo GraphQL', 'Jest', 'Detox',
  'Maestro', 'EAS Build', 'Sentry', 'Hermes', 'Lottie', 'MMKV',
];

const projects = [
  {icon: '💬', title: 'Chat & Messaging App', desc: 'Real-time messaging with Firebase, push notifications, and typing indicators.'},
  {icon: '🛒', title: 'E-Commerce Marketplace', desc: 'Full marketplace with Stripe/Razorpay payments, cart, and order management.'},
  {icon: '💪', title: 'Fitness & Habit Tracker', desc: 'Gesture-driven UI with Reanimated 3 animations and habit streak tracking.'},
  {icon: '✈️', title: 'Travel Companion App', desc: 'Maps integration, offline mode, location services, and trip planning.'},
  {icon: '🎬', title: 'Streaming App Clone', desc: 'Video playback, content feeds, downloads, and background audio.'},
];

const careers = [
  {icon: '📱', title: 'React Native Developer', desc: 'Build cross-platform mobile applications'},
  {icon: '🌐', title: 'Cross-Platform Mobile Developer', desc: 'iOS & Android from a single codebase'},
  {icon: '⚡', title: 'JavaScript Mobile Developer', desc: 'Leverage JS expertise in mobile'},
  {icon: '🏗️', title: 'Full Stack Developer', desc: 'End-to-end web + mobile development'},
];

export default function Home(): React.JSX.Element {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title="Enterprise React Native Training" description={siteConfig.tagline}>
      {/* Hero Section */}
      <header className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <span>🎓</span>
            <span>By Sitharaj Seenivasan — Full Stack & Senior Software Engineer</span>
          </div>
          <h1 className="hero-title">
            React Native Development<br />
            <span className="gradient-text">Complete Guide</span>
          </h1>
          <p className="hero-description">
            Comprehensive enterprise-grade training covering everything from JavaScript/TypeScript
            fundamentals to deploying production apps on iOS & Android. Built for corporate teams
            and serious developers.
          </p>
          <div className="hero-cta-group">
            <Link to="/docs/intro" className="hero-cta-primary">
              Start Learning →
            </Link>
            <Link
              href="https://pub-4bd5087c503a41ccafd70ad5588f3220.r2.dev/brochures/ReactNative_Development_Training_Sitharaj.pdf"
              className="hero-cta-secondary"
            >
              📄 Download Brochure
            </Link>
          </div>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">13</div>
              <div className="stat-label">Modules</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">66+</div>
              <div className="stat-label">Topics</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">30</div>
              <div className="stat-label">Weeks</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">110h</div>
              <div className="stat-label">Content</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">5</div>
              <div className="stat-label">Projects</div>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Features Section */}
        <section className="section">
          <h2 className="section-title">Why This Training?</h2>
          <p className="section-subtitle">
            Enterprise-focused curriculum designed for teams building production mobile applications at scale.
          </p>
          <div className="features-grid">
            {features.map((f, i) => (
              <div className="feature-card" key={i}>
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Modules Section */}
        <section className="section section-dark">
          <h2 className="section-title">Training Modules</h2>
          <p className="section-subtitle">
            13 comprehensive modules taking you from JavaScript fundamentals to advanced production deployment.
          </p>
          <div className="modules-grid">
            {modules.map((m) => (
              <Link to={m.link} className="module-card" key={m.num}>
                <div className="module-number">{m.num}</div>
                <h3>{m.title}</h3>
                <p>{m.desc}</p>
                <div className="module-meta">
                  <span className="module-tag">🕐 {m.weeks}</span>
                  <span className="module-tag">📝 {m.topics}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section className="section">
          <h2 className="section-title">Technologies & Libraries</h2>
          <p className="section-subtitle">
            Master the complete React Native ecosystem with 25+ technologies and libraries.
          </p>
          <div className="tech-grid">
            {techStack.map((tech, i) => (
              <span className="tech-badge" key={i}>{tech}</span>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="section section-dark">
          <h2 className="section-title">Projects You'll Build</h2>
          <p className="section-subtitle">
            Hands-on projects that mirror real-world enterprise applications.
          </p>
          <div className="projects-grid">
            {projects.map((p, i) => (
              <div className="project-card" key={i}>
                <div className="project-icon">{p.icon}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Prerequisites */}
        <section className="section">
          <h2 className="section-title">Prerequisites</h2>
          <p className="section-subtitle">What you need before starting this program.</p>
          <div className="prereq-grid">
            <div className="prereq-card">
              <div className="prereq-icon">📜</div>
              <div>
                <h4>JavaScript (ES6+) & HTML/CSS</h4>
                <p>Basic knowledge of modern JavaScript features and web fundamentals.</p>
              </div>
            </div>
            <div className="prereq-card">
              <div className="prereq-icon">⚛️</div>
              <div>
                <h4>React Basics (Helpful)</h4>
                <p>Familiarity with React fundamentals is helpful but not strictly required.</p>
              </div>
            </div>
            <div className="prereq-card">
              <div className="prereq-icon">💻</div>
              <div>
                <h4>Development Machine</h4>
                <p>Windows, macOS, or Linux with Node.js installed. macOS required for iOS.</p>
              </div>
            </div>
            <div className="prereq-card">
              <div className="prereq-icon">🔧</div>
              <div>
                <h4>Dev Tools</h4>
                <p>VS Code, Git, and a terminal. Android Studio for Android development.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Career Paths */}
        <section className="section section-dark">
          <h2 className="section-title">Career Paths</h2>
          <p className="section-subtitle">
            Roles you'll be prepared for after completing this program.
          </p>
          <div className="career-grid">
            {careers.map((c, i) => (
              <div className="career-card" key={i}>
                <div style={{fontSize: '2rem', marginBottom: '0.5rem'}}>{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section">
          <h2>Ready to Build Production Mobile Apps?</h2>
          <p>
            Join the enterprise-grade React Native training program trusted by developers and teams worldwide.
          </p>
          <div className="cta-buttons">
            <Link to="/docs/intro" className="hero-cta-primary">
              Start the Curriculum →
            </Link>
            <Link
              href="mailto:sitharaj.info@gmail.com"
              className="hero-cta-secondary"
            >
              📧 Contact for Training
            </Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
