import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'React Native Training',
  tagline: 'Enterprise-Grade React Native Development — From Fundamentals to Production',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://sitharaj88.github.io',
  baseUrl: '/react-native-training/',

  organizationName: 'sitharaj88',
  projectName: 'react-native-training',
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
    mermaid: true,
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/sitharaj88/react-native-training/tree/main/',
          showLastUpdateAuthor: true,
          showLastUpdateTime: true,
          breadcrumbs: true,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    '@docusaurus/theme-mermaid',
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        indexDocs: true,
        indexBlog: false,
        indexPages: true,
        docsRouteBasePath: '/docs',
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        searchBarShortcut: true,
        searchBarShortcutHint: true,
        searchResultLimits: 10,
        searchResultContextMaxLength: 80,
      },
    ],
  ],

  themeConfig: {
    image: 'img/social-card.png',
    metadata: [
      {name: 'keywords', content: 'react native, mobile development, training, corporate, enterprise, iOS, Android, cross-platform, Expo, TypeScript, Reanimated'},
      {name: 'twitter:card', content: 'summary_large_image'},
      {name: 'og:type', content: 'website'},
    ],
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    mermaid: {
      theme: {light: 'neutral', dark: 'dark'},
    },
    announcementBar: {
      id: 'training_announcement_v2',
      content:
        '⚡ 13 Modules · 66+ Topics · 5 Capstone Projects · Interactive Labs — <a href="/react-native-training/docs/intro">Start Learning →</a>',
      backgroundColor: '#4F46E5',
      textColor: '#ffffff',
      isCloseable: true,
    },
    navbar: {
      title: 'React Native Training',
      hideOnScroll: true,
      logo: {
        alt: 'React Native Training',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'curriculumSidebar',
          position: 'left',
          label: 'Curriculum',
        },
        {
          to: '/docs/architecture/overview',
          label: 'Architecture',
          position: 'left',
        },
        {
          to: '/docs/patterns/design-patterns',
          label: 'Patterns',
          position: 'left',
        },
        {
          to: '/capstones',
          label: 'Capstones',
          position: 'left',
        },
        {
          to: '/progress',
          label: 'Progress',
          position: 'left',
        },
        {
          href: 'https://pub-4bd5087c503a41ccafd70ad5588f3220.r2.dev/brochures/ReactNative_Development_Training_Sitharaj.pdf',
          label: 'Brochure',
          position: 'right',
        },
        {
          href: 'https://www.sitharaj.in',
          label: 'Sitharaj.in',
          position: 'right',
        },
        {
          href: 'https://github.com/sitharaj88',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Curriculum',
          items: [
            {label: 'Start here', to: '/docs/intro'},
            {label: 'JavaScript & TypeScript', to: '/docs/javascript-typescript/es6-essentials'},
            {label: 'React Native Core', to: '/docs/react-native-core/architecture'},
            {label: 'State Management', to: '/docs/state-management/local-global-state'},
            {label: 'Testing & QA', to: '/docs/testing-qa/unit-testing'},
          ],
        },
        {
          title: 'Advanced',
          items: [
            {label: 'Architecture Guide', to: '/docs/architecture/overview'},
            {label: 'Design Patterns', to: '/docs/patterns/design-patterns'},
            {label: 'Performance', to: '/docs/performance/react-performance'},
            {label: 'New Architecture', to: '/docs/advanced-topics/new-architecture'},
          ],
        },
        {
          title: 'Hands-on',
          items: [
            {label: 'Capstone projects', to: '/capstones'},
            {label: 'Your progress', to: '/progress'},
            {label: 'Popular libraries', to: '/docs/ecosystem/popular-libraries'},
            {label: 'Glossary', to: '/glossary'},
          ],
        },
        {
          title: 'Resources',
          items: [
            {label: 'Download brochure', href: 'https://pub-4bd5087c503a41ccafd70ad5588f3220.r2.dev/brochures/ReactNative_Development_Training_Sitharaj.pdf'},
            {label: 'Sitharaj.in', href: 'https://www.sitharaj.in'},
            {label: 'GitHub', href: 'https://github.com/sitharaj88'},
            {label: 'LinkedIn', href: 'https://linkedin.com/in/sitharaj08'},
          ],
        },
        {
          title: 'Contact',
          items: [
            {label: 'Email inquiry', href: 'mailto:sitharaj.info@gmail.com'},
            {label: 'All trainings', href: 'https://www.sitharaj.in/training'},
            {label: 'Developer tools', href: 'https://www.sitharaj.in/ai-tools'},
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Sitharaj Seenivasan · Built with Docusaurus. Tracking React Native 0.76+ · Expo SDK 53+`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'typescript', 'jsx', 'tsx', 'kotlin', 'swift', 'java', 'groovy', 'yaml'],
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 4,
    },
    docs: {
      sidebar: {
        hideable: false,
        autoCollapseCategories: true,
      },
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
