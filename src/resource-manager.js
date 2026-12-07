import Formula from './formula.js';
import FontInstaller from './font/installer.js';
import config from './sysconf.js';
import { createResourceLoader } from './resource-loader.js';

const loader = createResourceLoader(
  (path) => new FontInstaller(document, path).mount(),
  Formula,
  () => document.baseURI,
);
export default {
  ready(callback, options) {
    return loader.ready(callback, { ...config.resource, ...options });
  },
};
