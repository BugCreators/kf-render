/** Share initialization and allow retry after installation or measurement errors. */
export function createResourceLoader(install, Formula, baseURI) {
  let pending;
  return {
    ready(callback, options = {}) {
      if (!pending) {
        const path = new URL(options.path ?? 'resource/', baseURI()).href;
        pending = Promise.resolve()
          .then(() => install(path))
          .then(() => Formula)
          .catch((error) => {
            pending = undefined;
            throw error;
          });
      }
      return pending.then((Constructor) => {
        callback?.(Constructor);
        return Constructor;
      });
    },
  };
}
