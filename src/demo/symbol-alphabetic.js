import { loadRenderer } from './bootstrap.js';

async function start() {
  const { kf, kity, resourcePath } = await loadRenderer();
  await kf.ResourceManager.ready(
    function (Formula) {
      var formula = new Formula(document.getElementById('container'));

      var exps = [
        new kf.TextExpression(
          '\\aleph\\\\beth\\\\daleth\\\\gimel\\\\complement\\\\ell\\\\eth\\\\hbar\\\\hslash\\\\mho\\\\partial\\\\wp\\\\circledS\\\\Bbbk\\\\Finv\\\\Game\\\\Im\\\\Re\\',
        ),
      ];

      kity.Utils.each(exps, function (exp) {
        formula.appendExpression(exp);
      });
    },
    {
      path: resourcePath,
    },
  );
}
start().catch((error) => {
  const status = document.createElement('p');
  status.setAttribute('role', 'alert');
  status.textContent = error.message;
  document.body.prepend(status);
});
