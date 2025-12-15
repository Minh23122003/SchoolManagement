
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/SchoolManagement/',
  locale: undefined,
  routes: undefined,
  entryPointToBrowserMapping: {},
  assets: {
    'index.csr.html': {size: 880, hash: 'a7d91f6868a305b8f1b46d9ec75c66a93a15759eb3fd566114141deb3913d542', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1282, hash: '37d4ea092532b6c0892c36fba947fcc1b0972fb6b8b627549039a5ba37942083', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'styles-EJZ32H2C.css': {size: 92, hash: '4OZHyT8t/m8', text: () => import('./assets-chunks/styles-EJZ32H2C_css.mjs').then(m => m.default)}
  },
};
