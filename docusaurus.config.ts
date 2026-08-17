import type {Config} from '@docusaurus/types';
import type {Options, ThemeConfig} from '@docusaurus/preset-classic';

const config: Config = {
  title: 'AI Engineering Atlas',
  tagline: 'A living handbook and knowledge graph for AI engineering',
  favicon: 'img/favicon.svg',
  url: 'https://hsanny.github.io',
  baseUrl: '/ai-engineering-atlas/',
  organizationName: 'HSanny',
  projectName: 'ai-engineering-atlas',
  onBrokenLinks: 'throw',
  markdown: {hooks: {onBrokenMarkdownLinks: 'warn'}},
  trailingSlash: false,
  presets: [[
    'classic',
    {
      docs: {sidebarPath: './sidebars.ts', editUrl: 'https://github.com/HSanny/ai-engineering-atlas/edit/main/'},
      blog: false,
      theme: {customCss: './src/css/custom.css'},
    } satisfies Options,
  ]],
  themeConfig: {
    navbar: {
      title: 'AI Engineering Atlas',
      items: [
        {type: 'docSidebar', sidebarId: 'atlasSidebar', position: 'left', label: 'Handbook'},
        {to: '/graph', label: 'Knowledge Graph', position: 'left'},
        {href: 'https://github.com/HSanny/ai-engineering-atlas', label: 'GitHub', position: 'right'},
      ],
    },
    footer: {style: 'dark', copyright: `Copyright © ${new Date().getFullYear()} AI Engineering Atlas contributors.`},
    colorMode: {defaultMode: 'dark', respectPrefersColorScheme: true},
  } satisfies ThemeConfig,
};

export default config;
