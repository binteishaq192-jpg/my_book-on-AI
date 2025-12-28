import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'AI-Native Development Guide',
  tagline: 'Building Intelligent Applications with RAG, Auth, and Personalization',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://your-docusaurus-site.example.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'facebook', // Usually your GitHub org/user name.
  projectName: 'docusaurus', // Usually your repo name.

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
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
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  markdown: {
    mermaid: true,
  },
  themes: [
    '@docusaurus/theme-mermaid',
    [
      require.resolve("@easyops-cn/docusaurus-search-local"),
      {
        hashed: true,
        language: ["en"],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        indexBlog: true,
        indexDocs: true,
        searchBarShortcutHint: true,
      },
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    // Announcement bar
    announcementBar: {
      id: 'new_release',
      content: '🎉 <strong>New!</strong> Chapter 3: Two-Factor Authentication is now available! <a href="/docs/chapter-03-auth/two-factor-auth">Read it now</a>',
      backgroundColor: '#0b2E33',
      textColor: '#b8E3E9',
      isCloseable: true,
    },
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'AI Development Guide',
      logo: {
        alt: 'AI Development Guide Logo',
        src: 'img/logo.svg',
      },
      hideOnScroll: true,
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'bookSidebar',
          position: 'left',
          label: '📚 Book',
          className: 'navbar-book-link',
        },
        {
          to: '/blog',
          label: '📝 Blog',
          position: 'left',
          className: 'navbar-blog-link',
        },
        {
          type: 'dropdown',
          label: '🚀 Quick Start',
          position: 'left',
          items: [
            {
              label: '⚡ Getting Started',
              to: '/docs/intro',
            },
            {
              label: '🤖 AI Fundamentals',
              to: '/docs/chapter-01-fundamentals/intro',
            },
            {
              label: '🔍 RAG Systems',
              to: '/docs/chapter-02-rag-systems/intro',
            },
            {
              label: '🔐 Authentication',
              to: '/docs/chapter-03-auth/intro',
            },
          ],
        },
        {
          type: 'dropdown',
          label: '📖 Resources',
          position: 'left',
          items: [
            {
              label: '💻 Code Examples',
              href: 'https://github.com/yourusername/ai-book/tree/main/examples',
            },
            {
              label: '📺 Video Tutorials',
              href: 'https://youtube.com/@yourusername',
            },
            {
              label: '💬 Community Discord',
              href: 'https://discord.gg/yourinvite',
            },
            {
              label: '❓ FAQ',
              to: '/docs/intro',
            },
          ],
        },
        {
          href: 'https://discord.gg/yourinvite',
          position: 'right',
          className: 'header-discord-link',
          'aria-label': 'Discord Community',
        },
        {
          href: 'https://github.com/yourusername/ai-book',
          position: 'right',
          className: 'header-github-link',
          'aria-label': 'GitHub repository',
        },
        {
          href: 'https://twitter.com/yourusername',
          position: 'right',
          className: 'header-twitter-link',
          'aria-label': 'Twitter',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '📚 Documentation',
          items: [
            {
              label: '🚀 Getting Started',
              to: '/docs/intro',
            },
            {
              label: '🤖 AI Fundamentals',
              to: '/docs/chapter-01-fundamentals/intro',
            },
            {
              label: '🔍 RAG Systems',
              to: '/docs/chapter-02-rag-systems/intro',
            },
            {
              label: '🔐 Authentication',
              to: '/docs/chapter-03-auth/intro',
            },
          ],
        },
        {
          title: '💬 Community',
          items: [
            {
              label: '💬 Discord',
              href: 'https://discord.gg/yourinvite',
            },
            {
              label: '💼 LinkedIn',
              href: 'https://linkedin.com/company/yourcompany',
            },
            {
              label: '🐦 Twitter',
              href: 'https://twitter.com/yourusername',
            },
            {
              label: '📺 YouTube',
              href: 'https://youtube.com/@yourusername',
            },
          ],
        },
        {
          title: '🔗 More',
          items: [
            {
              label: '📝 Blog',
              to: '/blog',
            },
            {
              label: '💻 GitHub',
              href: 'https://github.com/yourusername/ai-book',
            },
            {
              label: '📖 Examples',
              href: 'https://github.com/yourusername/ai-book/tree/main/examples',
            },
            {
              label: '🤝 Contributing',
              href: 'https://github.com/yourusername/ai-book/blob/main/CONTRIBUTING.md',
            },
          ],
        },
        {
          title: '⚖️ Legal',
          items: [
            {
              label: '📜 Privacy Policy',
              to: '/privacy',
            },
            {
              label: '📋 Terms of Service',
              to: '/terms',
            },
            {
              label: '📄 License',
              href: 'https://github.com/yourusername/ai-book/blob/main/LICENSE',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} AI Development Guide. Built with ❤️ and Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
