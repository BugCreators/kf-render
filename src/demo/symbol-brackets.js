import { loadRenderer } from './bootstrap.js';

async function start() {
  const { kf, kity, resourcePath } = await loadRenderer();
  await kf.ResourceManager.ready(
    function (Formula) {
      var formula = new Formula(document.getElementById('container'));

      var exps = [
        new kf.TextExpression(
          '( ) \\langle\\ \\rangle\\ [ ] \\lceil\\ \\rceil\\ \\lbrace\\ \\rbrace\\  \\lfloor\\ \\rfloor\\  \\lVert\\ \\rVert\\',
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
