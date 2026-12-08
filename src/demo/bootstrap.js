import kity from 'kity';
import kf from '../index.js';

const moduleURL = import.meta.url;
const resourceBase = import.meta.env.DEV
  ? new URL(import.meta.env.BASE_URL, window.location.origin)
  : new URL('../', moduleURL);
const resourcePath = new URL('resource/', resourceBase).href;
export function loadRenderer() {
  return Promise.resolve({ kf, kity, resourcePath });
}
