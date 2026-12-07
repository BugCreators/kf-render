import { loadRenderer } from './bootstrap.js';

async function start() {
  const { kf, kity, resourcePath } = await loadRenderer();
  var formula = null;

  await kf.ResourceManager.ready(
    function (Formula) {
      formula = new Formula(document.getElementById('container'));

      var exps = [
        new kf.TextExpression('abcdefghijklmnopqrstuvwxyz'),
        new kf.TextExpression('ABCDEFGHIJKLMNOPQRSTUVWXYZ'),
        new kf.TextExpression('0123456789'),
        new kf.TextExpression('+ - = < > \' `` ^ a_b " | [ ] ( ) , : #'),
        new kf.TextExpression('\\imath\\\\jmath\\'),
      ];

      kity.Utils.each(exps, function (exp) {
        formula.appendExpression(exp);
      });
    },
    {
      path: resourcePath,
    },
  );

  document.onkeydown = function (e) {
    if ((e.ctrlKey || e.metaKey) && e.keyCode === 83) {
      e.preventDefault();

      formula.toPNG(function (url) {
        var image = new Image();

        image.src = url;

        image.style.border = '1px solid black';

        document.body.appendChild(image);
      });
    }
  };
}
start().catch((error) => {
  const status = document.createElement('p');
  status.setAttribute('role', 'alert');
  status.textContent = error.message;
  document.body.prepend(status);
});
