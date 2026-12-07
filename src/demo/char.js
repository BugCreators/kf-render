import { loadRenderer } from './bootstrap.js';

async function start() {
  const { kf, resourcePath } = await loadRenderer();
  let formula = null;

  await kf.ResourceManager.ready(
    (Formula) => {
      formula = new Formula(document.getElementById('container'));

      const exps = [
        new kf.TextExpression('abcdefghijklmnopqrstuvwxyz'),
        new kf.TextExpression('ABCDEFGHIJKLMNOPQRSTUVWXYZ'),
        new kf.TextExpression('0123456789'),
        new kf.TextExpression('+ - = < > \' `` ^ a_b " | [ ] ( ) , : #'),
        new kf.TextExpression('\\imath\\\\jmath\\'),
      ];

      exps.forEach((exp) => {
        formula.appendExpression(exp);
      });
    },
    {
      path: resourcePath,
    },
  );

  document.onkeydown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.keyCode === 83) {
      e.preventDefault();

      formula.toPNG((url) => {
        const image = new Image();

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
