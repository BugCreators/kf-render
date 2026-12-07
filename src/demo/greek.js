import { loadRenderer } from './bootstrap.js';

async function start() {
  const { kf, kity, resourcePath } = await loadRenderer();
  await kf.ResourceManager.ready(
    function (Formula) {
      var formula = new Formula(document.getElementById('container'));

      var exps = [
        new kf.TextExpression(
          '\\alpha\\\\beta\\\\gamma\\\\delta\\\\epsilon\\\\zeta\\\\eta\\\\theta\\\\iota\\\\kappa\\\\lambda\\\\mu\\\\nu\\\\xi\\\\omicron\\\\pi\\\\rho\\\\sigma\\\\tau\\\\upsilon\\\\phi\\\\chi\\\\psi\\\\omega\\',
        ),
        new kf.TextExpression(
          '\\Alpha\\\\Beta\\\\Gamma\\\\Delta\\\\Epsilon\\\\Zeta\\\\Eta\\\\Theta\\\\Iota\\\\Kappa\\\\Lambda\\\\Mu\\\\Nu\\\\Xi\\\\Omicron\\\\Pi\\\\Rho\\\\Sigma\\\\Tau\\\\Upsilon\\\\Phi\\\\Chi\\\\Psi\\\\Omega\\',
        ),
        new kf.TextExpression(
          '\\digamma\\\\varepsilon\\\\varkappa\\\\varphi\\\\varpi\\\\varrho\\\\varsigma\\\\vartheta\\',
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
