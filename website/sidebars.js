module.exports = {
  tutorialSidebar: [
    'intro',
    'indice',
    'relatorio',
    {
      type: 'category',
      label: 'Módulos WiFi',
      items: [
        'modulos/mod-hlk-7688a',
        'modulos/mod-hlk-rm04',
        'modulos/mod-hlk-rm60',
        'modulos/mod-hlk-rm65',
        'modulos/mod-hlk-rm08k'
      ],
    },
    {
      type: 'category',
      label: 'Repositório',
      items: [
        'repo/README',
        'repo/INDICE',
        'repo/RESUMO-ORGANIZACAO',
        {
          type: 'category',
          label: 'Relatórios',
          items: [
            'repo/relatorios/relatorio-modulos-wifi-hilink',
            'repo/relatorios/modulos-hilink'
          ],
        },
      ],
    },
  ],
};
