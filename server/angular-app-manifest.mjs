
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/angular-calculator-app/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/angular-calculator-app"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 458, hash: 'd745edabf72e0de06a64c3a76cdc591ecdbb037e0e09f35fd09f65adae2d4ecc', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 971, hash: '6dcb38e5b572637e5a47fcce7af9a4504befca8fce9bfcf1ba505616e3ceee3d', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 21591, hash: '431d9586a7ea147cac131c1287cdb5a4bba07cba37d5b7c668ec6304fca0f3fe', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};
