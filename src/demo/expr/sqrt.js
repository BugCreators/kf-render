import { loadRenderer } from '../bootstrap.js';

async function start() {
  const { kf, resourcePath } = await loadRenderer();
  await kf.ResourceManager.ready(
    (Formula) => {
      const formula = new Formula(document.getElementById('container'));

      const sqrt1 = new kf.CombinationExpression(
        new kf.SuperscriptExpression('q', 2),
        '+',
        new kf.SuperscriptExpression('p', 3),
      );
      const sqrt2 = new kf.CombinationExpression(new kf.RadicalExpression(sqrt1));
      const sqrt3 = new kf.CombinationExpression('-q+', sqrt2);
      const exps = [
        new kf.CombinationExpression('2=', new kf.RadicalExpression('4', '2')),
        new kf.RadicalExpression('a+b\\div\\c'),
        new kf.CombinationExpression('u=', new kf.RadicalExpression(sqrt3, 3)),
        new kf.CombinationExpression(
          'a+',
          new kf.RadicalExpression(new kf.FractionExpression('a', 'b')),
        ),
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
