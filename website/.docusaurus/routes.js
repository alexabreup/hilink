import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/hilink/docs',
    component: ComponentCreator('/hilink/docs', 'edb'),
    routes: [
      {
        path: '/hilink/docs/indice',
        component: ComponentCreator('/hilink/docs/indice', 'f1a'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/hilink/docs/intro',
        component: ComponentCreator('/hilink/docs/intro', '684'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/hilink/docs/modulos/hlk-rm65-legacy',
        component: ComponentCreator('/hilink/docs/modulos/hlk-rm65-legacy', '9df'),
        exact: true
      },
      {
        path: '/hilink/docs/modulos/mod-hlk-7688a',
        component: ComponentCreator('/hilink/docs/modulos/mod-hlk-7688a', 'b1f'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/hilink/docs/modulos/mod-hlk-rm04',
        component: ComponentCreator('/hilink/docs/modulos/mod-hlk-rm04', '5c7'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/hilink/docs/modulos/mod-hlk-rm08k',
        component: ComponentCreator('/hilink/docs/modulos/mod-hlk-rm08k', '1de'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/hilink/docs/modulos/mod-hlk-rm60',
        component: ComponentCreator('/hilink/docs/modulos/mod-hlk-rm60', '9b7'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/hilink/docs/modulos/mod-hlk-rm65',
        component: ComponentCreator('/hilink/docs/modulos/mod-hlk-rm65', '2f6'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/hilink/docs/prd-styles',
        component: ComponentCreator('/hilink/docs/prd-styles', 'b3c'),
        exact: true
      },
      {
        path: '/hilink/docs/relatorio',
        component: ComponentCreator('/hilink/docs/relatorio', '8d6'),
        exact: true,
        sidebar: "tutorialSidebar"
      }
    ]
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
