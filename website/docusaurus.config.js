// Docusaurus configuration for Hi-Link docs
module.exports = {
  title: 'Hi-Link — Análise de Módulos WiFi',
  tagline: 'Análises, comparações e recomendações de módulos Hi-Link',
  url: 'https://alexabreup.github.io',
  baseUrl: '/hilink/',
  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',
  favicon: 'img/favicon.ico',
  organizationName: 'alexabreup',
  projectName: 'hilink',
  presets: [
    [
      '@docusaurus/preset-classic',
      {
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: 'https://github.com/alexabreup/hilink/edit/main/',
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      },
    ],
  ],
  themeConfig: {
    navbar: {
      title: '',
      logo: {
        alt: 'Eletromidia / Hi-Link',
        // local logo placed in website/static/img/
        src: 'img/logo-eletromidia.png',
        href: 'docs/intro',
      },
      items: [
        { to: 'docs/intro', label: 'Docs', position: 'left' },
        { to: 'docs/relatorio', label: 'Relatórios', position: 'left' },
        { href: 'https://github.com/alexabreup/hilink', label: 'GitHub', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            { label: 'Introdução', to: 'docs/intro' },
            { label: 'Relatório', to: 'docs/relatorio' },
          ],
        },
        {
          title: 'Community',
          items: [
            { label: 'GitHub', href: 'https://github.com/alexabreup/hilink' },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Eletromidia / alexabreup`,
    },
  },
};
