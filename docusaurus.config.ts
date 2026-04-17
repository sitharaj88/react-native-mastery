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
  onBrokenMarkdownLinks: 'warn',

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

  themeConfig: {
    image: 'img/social-card.png',
    metadata: [
      {name: 'keywords', content: 'react native, mobile development, training, corporate, enterprise, iOS, Android, cross-platform'},
      {name: 'twitter:card', content: 'summary_large_image'},
      {name: 'og:type', content: 'website'},
    ],
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    announcementBar: {
      id: 'training_announcement',
      content: '⚡ 13 Comprehensive Modules • 66+ Topics • 30 Weeks • Enterprise-Ready Curriculum — <a href="/react-native-training/docs/intro">Start Learning →</a>',
      backgroundColor: '#6C63FF',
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
          title: 'Training Modules',
          items: [
            {label: 'JavaScript & TypeScript', to: '/docs/01-javascript-typescript/es6-essentials'},
            {label: 'React Native Core', to: '/docs/03-react-native-core/architecture'},
            {label: 'State Management', to: '/docs/05-state-management/local-global-state'},
            {label: 'Testing & QA', to: '/docs/10-testing-qa/unit-testing'},
          ],
        },
        {
          title: 'Advanced Topics',
          items: [
            {label: 'Architecture Guide', to: '/docs/architecture/overview'},
            {label: 'Design Patterns', to: '/docs/patterns/design-patterns'},
            {label: 'Performance', to: '/docs/11-performance/react-performance'},
            {label: 'New Architecture', to: '/docs/13-advanced-topics/new-architecture'},
          ],
        },
        {
          title: 'Resources',
          items: [
            {label: 'Download Brochure', href: 'https://pub-4bd5087c503a41ccafd70ad5588f3220.r2.dev/brochures/ReactNative_Development_Training_Sitharaj.pdf'},
            {label: 'Sitharaj.in', href: 'https://www.sitharaj.in'},
            {label: 'GitHub', href: 'https://github.com/sitharaj88'},
            {label: 'LinkedIn', href: 'https://linkedin.com/in/sitharaj08'},
          ],
        },
        {
          title: 'Contact',
          items: [
            {label: 'Email Training Inquiry', href: 'mailto:sitharaj.info@gmail.com'},
            {label: 'View All Trainings', href: 'https://www.sitharaj.in/training'},
            {label: 'Developer Tools', href: 'https://www.sitharaj.in/ai-tools'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Sitharaj Seenivasan. Enterprise React Native Training Program.`,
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
        hideable: true,
        autoCollapseCategories: true,
      },
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
