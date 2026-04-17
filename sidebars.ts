import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  curriculumSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Ecosystem',
      collapsed: true,
      items: [
        'ecosystem/popular-libraries',
      ],
    },
    {
      type: 'category',
      label: 'Module 01 — JavaScript & TypeScript',
      collapsed: true,
      items: [
        'javascript-typescript/es6-essentials',
        'javascript-typescript/advanced-javascript',
        'javascript-typescript/typescript-fundamentals',
        'javascript-typescript/typescript-react',
      ],
    },
    {
      type: 'category',
      label: 'Module 02 — React Fundamentals',
      collapsed: true,
      items: [
        'react-fundamentals/core-concepts',
        'react-fundamentals/advanced-react',
      ],
    },
    {
      type: 'category',
      label: 'Module 03 — React Native Core',
      collapsed: true,
      items: [
        'react-native-core/setup-environment',
        'react-native-core/architecture',
        'react-native-core/core-components',
        'react-native-core/lists-and-input',
        'react-native-core/styling-responsive',
        'react-native-core/forms-validation',
        'react-native-core/platform-apis',
        'react-native-core/debugging-devtools',
        'react-native-core/accessibility',
      ],
    },
    {
      type: 'category',
      label: 'Module 04 — Navigation & Routing',
      collapsed: true,
      items: [
        'navigation-routing/react-navigation',
        'navigation-routing/advanced-navigation',
      ],
    },
    {
      type: 'category',
      label: 'Module 05 — State Management',
      collapsed: true,
      items: [
        'state-management/local-global-state',
        'state-management/modern-state',
        'state-management/persistence',
      ],
    },
    {
      type: 'category',
      label: 'Module 06 — Networking & API',
      collapsed: true,
      items: [
        'networking-api/rest-graphql',
        'networking-api/advanced-networking',
        'networking-api/offline-first',
      ],
    },
    {
      type: 'category',
      label: 'Module 07 — Firebase & Backend',
      collapsed: true,
      items: [
        'firebase-backend/authentication',
        'firebase-backend/database-storage',
        'firebase-backend/services',
      ],
    },
    {
      type: 'category',
      label: 'Module 08 — Animations & Gestures',
      collapsed: true,
      items: [
        'animations-gestures/animations',
        'animations-gestures/gestures-drawing',
      ],
    },
    {
      type: 'category',
      label: 'Module 09 — Native Modules',
      collapsed: true,
      items: [
        'native-modules/native-integration',
        'native-modules/device-features',
        'native-modules/platform-features',
        'native-modules/push-notifications',
        'native-modules/internationalization',
      ],
    },
    {
      type: 'category',
      label: 'Module 10 — Testing & QA',
      collapsed: true,
      items: [
        'testing-qa/unit-testing',
        'testing-qa/quality-tooling',
      ],
    },
    {
      type: 'category',
      label: 'Module 11 — Performance',
      collapsed: true,
      items: [
        'performance/react-performance',
        'performance/runtime-optimization',
      ],
    },
    {
      type: 'category',
      label: 'Module 12 — Publishing & Deployment',
      collapsed: true,
      items: [
        'publishing-deployment/app-publishing',
        'publishing-deployment/operations',
        'publishing-deployment/security',
        'publishing-deployment/cicd-pipelines',
      ],
    },
    {
      type: 'category',
      label: 'Module 13 — Advanced & Emerging',
      collapsed: true,
      items: [
        'advanced-topics/new-architecture',
        'advanced-topics/emerging-trends',
        'advanced-topics/monorepo-code-sharing',
        'advanced-topics/react-native-web',
      ],
    },
    {
      type: 'html',
      value: '<div class="sidebar-divider"><span>Reference</span></div>',
      defaultStyle: true,
    },
    {
      type: 'category',
      label: 'Architecture Guide',
      collapsed: true,
      items: [
        'architecture/overview',
        'architecture/project-structure',
        'architecture/clean-architecture',
      ],
    },
    {
      type: 'category',
      label: 'Design Patterns',
      collapsed: true,
      items: [
        'patterns/design-patterns',
        'patterns/state-patterns',
        'patterns/component-patterns',
      ],
    },
  ],
};

export default sidebars;
