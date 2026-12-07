import { loadRenderer } from '../bootstrap.js';

async function start() {
  const { kf, kity, resourcePath } = await loadRenderer();
  await kf.ResourceManager.ready(
    function (Formula) {
      var formula = new Formula(document.getElementById('container'));

      var exps = [
        new kf.CombinationExpression(
          'a',
          new kf.ScriptExpression('a', '2'),
          '+',
          new kf.SuperscriptExpression('b', '2'),
          '=',
          new kf.SuperscriptExpression('c', '2'),
        ),
        new kf.CombinationExpression(
          'x',
          new kf.SubscriptExpression('x', '1'),
          '+',
          new kf.SubscriptExpression('x', '2'),
        ),
        new kf.CombinationExpression('a', new kf.SubscriptExpression('x', 'a'), 'c'),
        new kf.CombinationExpression(new kf.ScriptExpression(null, 'n', '1'), 'Y'),
        new kf.ScriptExpression('x', 'n'),
        new kf.SuperscriptExpression('x', 'a'),
        new kf.SubscriptExpression('x', 'a'),
        new kf.SubscriptExpression('x', 'b'),
        new kf.SubscriptExpression('x', 2),
        new kf.ScriptExpression('x', 2, 2),
        new kf.SubscriptExpression('y', 2),
        new kf.SuperscriptExpression('x', new kf.SuperscriptExpression('x', 3)),
        new kf.SuperscriptExpression('x', new kf.SubscriptExpression('x', 3)),
        new kf.SubscriptExpression('x', new kf.SuperscriptExpression('x', 3)),
        new kf.SubscriptExpression('x', 'a'),
        new kf.SubscriptExpression('x', 'b'),
        new kf.SubscriptExpression('a', new kf.FractionExpression('x', 'y')),
        new kf.SuperscriptExpression('a', new kf.FractionExpression('x', 'y')),
        new kf.ScriptExpression('a', 'x', 'y'),
        new kf.ScriptExpression(new kf.FractionExpression('x', 'y'), 'a'),
        new kf.SubscriptExpression(new kf.FractionExpression('x', 'y'), 'a'),
        new kf.SubscriptExpression(new kf.FractionExpression('x', 'x'), 'a'),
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
