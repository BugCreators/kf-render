import { loadRenderer } from './bootstrap.js';

async function start() {
  const { kf, resourcePath } = await loadRenderer();
  await kf.ResourceManager.ready(
    (Formula) => {
      const formula = new Formula(document.getElementById('container'));

      const exps = [
        new kf.TextExpression(
          '#\\angle\\\\backprime\\\\bigstar\\\\blacklozenge\\\\blacksquare\\\\blacktriangle\\',
        ),
        new kf.TextExpression(
          '\\blacktriangledown\\\\bot\\\\clubsuit\\\\diagdown\\\\diagup\\\\diamondsuit\\\\emptyset\\',
        ),
        new kf.TextExpression(
          '\\exists\\\\flat\\\\forall\\\\heartsuit\\\\infty\\\\lozenge\\\\measuredangle\\\\nabla\\',
        ),
        new kf.TextExpression(
          '\\natural\\\\neg\\\\lnot\\\\nexists\\\\prime\\\\sharp\\\\spadesuit\\\\sphericalangle\\',
        ),
        new kf.TextExpression('\\surd\\\\top\\\\triangle\\\\triangledown\\\\varnothing\\'),
      ];

      exps.forEach((exp) => {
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
