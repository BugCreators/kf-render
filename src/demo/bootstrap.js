const moduleURL = import.meta.url;
const resourceBase = import.meta.env.DEV
  ? new URL(import.meta.env.BASE_URL, window.location.origin)
  : new URL('../', moduleURL);
const resourcePath = new URL('resource/', resourceBase).href;
await new Promise((resolve, reject) => {
  const script = document.createElement('script');
  script.src = new URL('lib/kitygraph.all.js', resourceBase).href;
  script.onload = resolve;
  script.onerror = () => reject(new Error('加载 Kity 失败'));
  document.head.appendChild(script);
});
const { default: kf } = await import('../index.js');
const kity = window.kity;
export { kf, kity, resourcePath };
