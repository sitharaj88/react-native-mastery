import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function NotFound(): React.JSX.Element {
  return (
    <Layout
      title="Page Not Found"
      description="The page you were looking for doesn't exist."
    >
      <main className="not-found-page">
        <div className="not-found-inner">
          <div className="not-found-eyebrow">
            <span className="not-found-eyebrow-dot" />
            <span>Error 404</span>
          </div>

          <h1 className="not-found-title">
            This page took a<br />
            <span className="not-found-title-accent">wrong route</span>
          </h1>

          <p className="not-found-description">
            The link is broken, the page moved, or you mistyped the URL.
            Try one of the destinations below — or jump back to the curriculum.
          </p>

          <div className="not-found-actions">
            <Link to="/" className="btn-primary">
              Back to Home
              <span aria-hidden="true">→</span>
            </Link>
            <Link to="/docs/intro" className="btn-secondary">
              Browse Curriculum
            </Link>
          </div>

          <div className="not-found-grid">
            <Link to="/docs/intro" className="not-found-card">
              <div className="not-found-card-icon">📚</div>
              <div className="not-found-card-title">Start Learning</div>
              <div className="not-found-card-desc">Begin from the curriculum introduction.</div>
            </Link>
            <Link to="/docs/architecture/overview" className="not-found-card">
              <div className="not-found-card-icon">🏗️</div>
              <div className="not-found-card-title">Architecture</div>
              <div className="not-found-card-desc">Layered design and clean architecture.</div>
            </Link>
            <Link to="/docs/patterns/design-patterns" className="not-found-card">
              <div className="not-found-card-icon">🎨</div>
              <div className="not-found-card-title">Patterns</div>
              <div className="not-found-card-desc">Component, design, and state patterns.</div>
            </Link>
            <Link to="/docs/ecosystem/popular-libraries" className="not-found-card">
              <div className="not-found-card-icon">📦</div>
              <div className="not-found-card-title">Libraries</div>
              <div className="not-found-card-desc">The 2026 ecosystem at a glance.</div>
            </Link>
            <Link to="/docs/react-native-core/architecture" className="not-found-card">
              <div className="not-found-card-icon">⚛️</div>
              <div className="not-found-card-title">RN Core</div>
              <div className="not-found-card-desc">Bridge, JSI, Fabric, TurboModules.</div>
            </Link>
            <Link to="/docs/advanced-topics/emerging-trends" className="not-found-card">
              <div className="not-found-card-icon">🚀</div>
              <div className="not-found-card-title">What's Next</div>
              <div className="not-found-card-desc">Trends shaping React Native in 2026.</div>
            </Link>
          </div>
        </div>
      </main>
    </Layout>
  );
}
