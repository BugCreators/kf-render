import { loadRenderer } from '../bootstrap.js';

async function start() {
  const { kf, kity, resourcePath } = await loadRenderer();
  await kf.ResourceManager.ready(
    function (Formula) {
      var formula = new Formula(document.getElementById('container'));

      var sqrt1 = new kf.CombinationExpression(
          new kf.SuperscriptExpression('q', 2),
          '+',
          new kf.SuperscriptExpression('p', 3),
        ),
        sqrt2 = new kf.CombinationExpression(new kf.RadicalExpression(sqrt1)),
        sqrt3 = new kf.CombinationExpression('-q+', sqrt2),
        exps = [
          new kf.CombinationExpression('2=', new kf.RadicalExpression('4', '2')),
          new kf.RadicalExpression('a+b\\div\\c'),
          new kf.CombinationExpression('u=', new kf.RadicalExpression(sqrt3, 3)),
          new kf.CombinationExpression(
            'a+',
            new kf.RadicalExpression(new kf.FractionExpression('a', 'b')),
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
