import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'iOS Dev Notes',
  tagline: 'Заметки по iOS-разработке',
  favicon: 'img/logo.svg',

  future: {
    v4: true,
  },

  url: 'https://niklerios2.github.io',
  baseUrl: '/iOS-devnotes/',

  organizationName: 'niklerios2',
  projectName: 'iOS-devnotes',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'ru',
    locales: ['ru'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: 'docs',
          editUrl: 'https://github.com/niklerios2/iOS-devnotes/tree/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'iOS Dev Notes',
      logo: {
        alt: 'Swift',
        src: 'img/logo.svg',
        width: 32,
        height: 32,
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'swiftSidebar',
          position: 'left',
          label: 'Swift',
        },
        {
          type: 'docSidebar',
          sidebarId: 'swiftuiSidebar',
          position: 'left',
          label: 'SwiftUI',
        },
        {
          type: 'docSidebar',
          sidebarId: 'uikitSidebar',
          position: 'left',
          label: 'UIKit',
        },
        {
          href: 'https://github.com/niklerios2/iOS-devnotes',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Разделы',
          items: [
            {label: 'Swift', to: '/docs/swift/overview'},
            {label: 'SwiftUI', to: '/docs/swiftui/overview'},
            {label: 'UIKit', to: '/docs/uikit/overview'},
          ],
        },
        {
          title: 'Ещё',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/niklerios2/iOS-devnotes',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} iOS Dev Notes. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['swift'],
      defaultLanguage: 'swift',
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
