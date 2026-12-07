import { loadRenderer } from '../bootstrap.js';

async function start() {
  const { kf, resourcePath } = await loadRenderer();
  await kf.ResourceManager.ready(
    (Formula) => {
      const formula = new Formula(document.getElementById('container'));

      const exps = [
        new kf.CombinationExpression(
          new kf.FractionExpression('1', '2'),
          '+\\cdots\\+',
          new kf.FractionExpression('1', '10'),
        ),
        new kf.FractionExpression('a-b', 'a+b'),
        new kf.CombinationExpression('a+', new kf.FractionExpression('a', 'b')),
        new kf.FractionExpression('x', 'y'),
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
