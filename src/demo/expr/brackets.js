import { loadRenderer } from '../bootstrap.js';

async function start() {
  const { kf, resourcePath } = await loadRenderer();
  await kf.ResourceManager.ready(
    (Formula) => {
      const formula = new Formula(document.getElementById('container'));

      const exps = [
        new kf.BracketsExpression('(', ')', new kf.FractionExpression('a-b', 'a+b')),
        new kf.BracketsExpression('[', ']', 'a-b'),
        new kf.BracketsExpression('{', '}', 'a-b'),
        new kf.BracketsExpression('|', 'a\\div\\b'),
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
