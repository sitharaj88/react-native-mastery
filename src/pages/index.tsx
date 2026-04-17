import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

/* ── Data ── */

const modules = [
  { num: 1, title: 'JavaScript & TypeScript Foundation', desc: 'ES6+ essentials, advanced patterns, TypeScript generics, utility types, and React integration with strong typing.', weeks: '3 Weeks', topics: '4 Topics', link: '/docs/javascript-typescript/es6-essentials' },
  { num: 2, title: 'React Fundamentals', desc: 'Components, JSX, hooks ecosystem, Context API, custom hooks, and advanced composition patterns.', weeks: '2 Weeks', topics: '2 Topics', link: '/docs/react-fundamentals/core-concepts' },
  { num: 3, title: 'React Native Core', desc: 'Bridge & JSI architecture, Fabric renderer, core components, styling, forms, debugging, accessibility, and platform APIs.', weeks: '4 Weeks', topics: '9 Topics', link: '/docs/react-native-core/architecture' },
  { num: 4, title: 'Navigation & Routing', desc: 'React Navigation stack/tab/drawer, Expo Router, deep linking, authentication flows, and transitions.', weeks: '2 Weeks', topics: '2 Topics', link: '/docs/navigation-routing/react-navigation' },
  { num: 5, title: 'State Management', desc: 'Redux Toolkit, RTK Query, Zustand, Jotai, TanStack Query, MMKV, AsyncStorage, and XState.', weeks: '3 Weeks', topics: '3 Topics', link: '/docs/state-management/local-global-state' },
  { num: 6, title: 'Networking & API Integration', desc: 'REST with Axios, GraphQL with Apollo, RTK Query, WebSocket, offline-first architecture, and image uploads.', weeks: '2 Weeks', topics: '3 Topics', link: '/docs/networking-api/rest-graphql' },
  { num: 7, title: 'Firebase & Backend Services', desc: 'Authentication, Firestore, Cloud Storage, push notifications, analytics, Crashlytics, Supabase & Appwrite.', weeks: '3 Weeks', topics: '3 Topics', link: '/docs/firebase-backend/authentication' },
  { num: 8, title: 'Animations & Gestures', desc: 'Animated API, Reanimated 3, layout animations, Lottie, Gesture Handler, and Skia for custom drawing.', weeks: '2 Weeks', topics: '2 Topics', link: '/docs/animations-gestures/animations' },
  { num: 9, title: 'Native Modules & Integration', desc: 'Bridging Swift/Kotlin, Turbo Modules, Fabric Components, camera, maps, push notifications, i18n, and biometrics.', weeks: '3 Weeks', topics: '5 Topics', link: '/docs/native-modules/native-integration' },
  { num: 10, title: 'Testing & Quality Assurance', desc: 'Jest, React Native Testing Library, Detox, Maestro E2E, ESLint, Prettier, Husky, and CI/CD pipelines.', weeks: '2 Weeks', topics: '2 Topics', link: '/docs/testing-qa/unit-testing' },
  { num: 11, title: 'Performance Optimization', desc: 'Memoization strategies, FlatList tuning, image optimization, Hermes engine, and bundle analysis.', weeks: '2 Weeks', topics: '2 Topics', link: '/docs/performance/react-performance' },
  { num: 12, title: 'Publishing & Deployment', desc: 'EAS Build/Submit/Update, Play Console, App Store Connect, mobile security, CI/CD pipelines, and OTA updates.', weeks: '2 Weeks', topics: '4 Topics', link: '/docs/publishing-deployment/app-publishing' },
  { num: 13, title: 'Advanced & Emerging Topics', desc: 'New Architecture deep dive, Expo Modules API, React Native for Web, monorepo code sharing, and AI integration.', weeks: '2 Weeks', topics: '4 Topics', link: '/docs/advanced-topics/new-architecture' },
];

const features = [
  { icon: '🏢', title: 'Enterprise Architecture', desc: 'Battle-tested patterns used by Fortune 500 companies building production-grade mobile applications at scale.' },
  { icon: '📱', title: 'True Cross-Platform', desc: 'Single codebase targeting iOS, Android, Web, Desktop and TV — with platform-specific optimizations built in.' },
  { icon: '⚡', title: 'New Architecture Ready', desc: 'Complete coverage of JSI, Fabric, Turbo Modules and Codegen — React Native\'s revolutionary new engine.' },
  { icon: '🧪', title: 'Testing-First Approach', desc: 'Unit, integration and E2E testing with Jest, RNTL, Detox and Maestro for bulletproof software quality.' },
  { icon: '🚀', title: 'CI/CD & DevOps', desc: 'GitHub Actions, EAS Build, OTA updates, Sentry monitoring, and fully automated deployment pipelines.' },
  { icon: '🎯', title: 'Design Patterns', desc: 'Clean Architecture, MVVM, Repository pattern, dependency injection, and enterprise state management.' },
];

const techStack = [
  'JavaScript', 'TypeScript', 'React', 'React Native', 'Expo',
  'Redux Toolkit', 'Zustand', 'TanStack Query', 'React Navigation',
  'Expo Router', 'Reanimated 3', 'Gesture Handler', 'Skia',
  'Firebase', 'Supabase', 'Apollo GraphQL', 'Jest', 'Detox',
  'Maestro', 'EAS Build', 'Sentry', 'Hermes', 'Lottie', 'MMKV',
  'XState',
];

const projects = [
  { icon: '💬', title: 'Real-Time Chat App', desc: 'Firebase-powered messaging with push notifications, typing indicators, and media sharing.' },
  { icon: '🛒', title: 'E-Commerce Platform', desc: 'Full marketplace with Stripe/Razorpay payments, cart management, and order tracking.' },
  { icon: '💪', title: 'Fitness Tracker', desc: 'Gesture-driven UI with Reanimated 3, health data integration, and habit tracking.' },
  { icon: '✈️', title: 'Travel Companion', desc: 'Maps integration, offline mode, geolocation services, and collaborative trip planning.' },
  { icon: '🎬', title: 'Streaming App', desc: 'Video playback, content feeds, background audio, and offline download management.' },
];

const careers = [
  { icon: '📱', title: 'React Native Developer', desc: 'Build cross-platform mobile apps for top companies' },
  { icon: '🌐', title: 'Mobile Engineer', desc: 'Ship to iOS and Android from a single codebase' },
  { icon: '⚡', title: 'Senior Mobile Dev', desc: 'Lead mobile teams with architecture expertise' },
  { icon: '🏗️', title: 'Full-Stack Developer', desc: 'End-to-end web and mobile development' },
];

const prerequisites = [
  { icon: '📜', title: 'JavaScript (ES6+) & HTML/CSS', desc: 'Solid knowledge of modern JavaScript and web fundamentals.' },
  { icon: '⚛️', title: 'React Basics (Helpful)', desc: 'Familiarity with React is helpful but not strictly required.' },
  { icon: '💻', title: 'Development Machine', desc: 'Windows, macOS or Linux with Node.js. macOS for iOS development.' },
  { icon: '🔧', title: 'Dev Tools', desc: 'VS Code, Git, terminal. Android Studio for Android builds.' },
];

/* ── Trust Icons ── */

function CheckShield() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      <path d="m9 12 2 2 4-4"/>
    </svg>
  );
}

function Globe() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
  );
}

function Zap() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
    </svg>
  );
}

function Award() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="6"/>
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
    </svg>
  );
}

function BookOpen() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
    </svg>
  );
}

/* ── Page ── */

export default function Home(): React.JSX.Element {
  const {siteConfig} = useDocusaurusContext();

  return (
    <Layout
      title="Enterprise React Native Training"
      description={siteConfig.tagline}
    >
      {/* ══════ HERO ══════ */}
      <header className="hero-section">
        <div className="hero-bg">
          <div className="hero-float-shape" />
          <div className="hero-float-shape" />
          <div className="hero-float-shape" />
        </div>

        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-dot" />
            <span>By Sitharaj Seenivasan — Senior Software Engineer</span>
          </div>

          <h1 className="hero-title">
            React Native<br />
            <span className="hero-title-accent">Enterprise Training</span>
          </h1>

          <p className="hero-description">
            A comprehensive, production-focused curriculum covering everything from
            JavaScript/TypeScript fundamentals to deploying enterprise mobile apps on
            iOS &amp; Android. Built for corporate teams and serious developers.
          </p>

          <div className="hero-actions">
            <Link to="/docs/intro" className="btn-primary">
              Explore Curriculum
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="https://pub-4bd5087c503a41ccafd70ad5588f3220.r2.dev/brochures/ReactNative_Development_Training_Sitharaj.pdf"
              className="btn-secondary"
            >
              Download Brochure
            </Link>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-value">13</div>
              <div className="hero-stat-label">Modules</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">78+</div>
              <div className="hero-stat-label">Topics</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">30</div>
              <div className="hero-stat-label">Weeks</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">130h</div>
              <div className="hero-stat-label">Content</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">5</div>
              <div className="hero-stat-label">Projects</div>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* ══════ TRUST BAR ══════ */}
        <section className="trust-bar">
          <div className="trust-bar-inner">
            <div className="trust-label">Trusted Training Standards</div>
            <div className="trust-items">
              <div className="trust-item"><CheckShield /> Production Ready</div>
              <div className="trust-item"><Globe /> Cross-Platform</div>
              <div className="trust-item"><Zap /> New Architecture</div>
              <div className="trust-item"><Award /> Industry Best Practices</div>
              <div className="trust-item"><BookOpen /> Hands-On Projects</div>
            </div>
          </div>
        </section>

        {/* ══════ WHY THIS TRAINING ══════ */}
        <section className="landing-section">
          <div className="section-inner">
            <div className="section-header">
              <div className="section-overline">Why Choose This Program</div>
              <h2 className="section-title">
                Enterprise-Focused Curriculum
              </h2>
              <p className="section-description">
                Designed for teams building production mobile applications at scale — covering
                architecture, testing, performance, and deployment best practices.
              </p>
            </div>
            <div className="features-grid">
              {features.map((f, i) => (
                <div className="feature-card" key={i}>
                  <div className="feature-icon-wrap">{f.icon}</div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════ TRAINING MODULES ══════ */}
        <section className="landing-section landing-section--alt">
          <div className="section-inner">
            <div className="section-header">
              <div className="section-overline">Complete Curriculum</div>
              <h2 className="section-title">13 Training Modules</h2>
              <p className="section-description">
                A structured learning path from JavaScript fundamentals through advanced
                production deployment — each module building on the previous.
              </p>
            </div>
            <div className="modules-grid">
              {modules.map((m) => (
                <Link to={m.link} className="module-card" key={m.num}>
                  <div className="module-card-header">
                    <div className="module-num">{String(m.num).padStart(2, '0')}</div>
                    <h3>{m.title}</h3>
                  </div>
                  <p>{m.desc}</p>
                  <div className="module-meta">
                    <span className="module-tag">{m.weeks}</span>
                    <span className="module-tag">{m.topics}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ══════ TECH STACK ══════ */}
        <section className="landing-section">
          <div className="section-inner">
            <div className="section-header">
              <div className="section-overline">Technologies & Libraries</div>
              <h2 className="section-title">
                Master the React Native Ecosystem
              </h2>
              <p className="section-description">
                Over 25 technologies, libraries and tools — covering every layer of the
                modern React Native stack.
              </p>
            </div>
            <div className="tech-container">
              {techStack.map((tech, i) => (
                <span className="tech-badge" key={i}>{tech}</span>
              ))}
            </div>
          </div>
        </section>

        {/* ══════ PROJECTS ══════ */}
        <section className="landing-section landing-section--alt">
          <div className="section-inner">
            <div className="section-header">
              <div className="section-overline">Hands-On Experience</div>
              <h2 className="section-title">Production-Grade Projects</h2>
              <p className="section-description">
                Build real-world applications that demonstrate enterprise-level mobile development skills.
              </p>
            </div>
            <div className="projects-grid">
              {projects.map((p, i) => (
                <div className="project-card" key={i}>
                  <div className="project-icon">{p.icon}</div>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════ PREREQUISITES ══════ */}
        <section className="landing-section">
          <div className="section-inner">
            <div className="section-header">
              <div className="section-overline">Before You Start</div>
              <h2 className="section-title">Prerequisites</h2>
              <p className="section-description">
                What you need before beginning this program.
              </p>
            </div>
            <div className="prereq-grid">
              {prerequisites.map((p, i) => (
                <div className="prereq-card" key={i}>
                  <div className="prereq-icon-wrap">{p.icon}</div>
                  <div>
                    <h4>{p.title}</h4>
                    <p>{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════ CAREER PATHS ══════ */}
        <section className="landing-section landing-section--alt">
          <div className="section-inner">
            <div className="section-header">
              <div className="section-overline">Your Future</div>
              <h2 className="section-title">Career Paths</h2>
              <p className="section-description">
                Roles you'll be prepared for after completing this program.
              </p>
            </div>
            <div className="career-grid">
              {careers.map((c, i) => (
                <div className="career-card" key={i}>
                  <div className="career-icon">{c.icon}</div>
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════ INSTRUCTOR ══════ */}
        <section className="instructor-section">
          <div className="section-inner">
            <div className="section-header">
              <div className="section-overline">Your Instructor</div>
              <h2 className="section-title">Learn from an Expert</h2>
            </div>
            <div className="instructor-card">
              <div className="instructor-avatar">SS</div>
              <div className="instructor-info">
                <h3>Sitharaj Seenivasan</h3>
                <div className="instructor-title">
                  Full Stack &amp; Senior Software Engineer
                </div>
                <p>
                  Experienced engineer specializing in React Native, iOS, Android,
                  and full-stack development. Passionate about building high-quality
                  mobile applications and helping teams adopt best practices for
                  enterprise-grade software delivery.
                </p>
                <div className="instructor-links">
                  <a
                    href="https://www.sitharaj.in"
                    className="instructor-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    sitharaj.in
                  </a>
                  <a
                    href="https://github.com/sitharaj88"
                    className="instructor-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://linkedin.com/in/sitharaj08"
                    className="instructor-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="mailto:sitharaj.info@gmail.com"
                    className="instructor-link"
                  >
                    Contact
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══════ CTA ══════ */}
        <section className="cta-section">
          <div className="cta-inner">
            <h2>Ready to Build Production Mobile Apps?</h2>
            <p>
              Start the enterprise-grade React Native training program — trusted by
              developers and teams worldwide.
            </p>
            <div className="cta-actions">
              <Link to="/docs/intro" className="btn-primary">
                Start the Curriculum
                <span aria-hidden="true">→</span>
              </Link>
              <Link href="mailto:sitharaj.info@gmail.com" className="btn-secondary">
                Contact for Training
              </Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
