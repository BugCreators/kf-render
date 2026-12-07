import { loadRenderer } from '../bootstrap.js';

async function start() {
  const { kf, kity, resourcePath } = await loadRenderer();
  await kf.ResourceManager.ready(
    function (Formula) {
      var formula = new Formula(document.getElementById('container'));

      var exps = [
        new kf.CombinationExpression('a=', new kf.IntegrationExpression('a+b'), '+b'),
        new kf.CombinationExpression(
          'a',
          new kf.IntegrationExpression('f(x)a', null, new kf.FractionExpression('a', 'b')),
          'a',
        ),
        new kf.CombinationExpression(
          'a',
          new kf.IntegrationExpression('f(x)', 'a').setType(2),
          'a',
        ),
        new kf.CombinationExpression(
          'x\\cdot\\',
          new kf.IntegrationExpression('f(x)', 'a', 'b').setType(3),
        ),
        new kf.CombinationExpression('x=', new kf.SummationExpression('a+b'), 'adsad'),
        new kf.CombinationExpression(
          'a*',
          new kf.CombinationExpression('x=', new kf.SummationExpression('a+b', 'a'), 'adsad'),
        ),
        new kf.CombinationExpression(
          'c\\div\\',
          new kf.CombinationExpression(
            'x=',
            new kf.SummationExpression('a+b', null, 'n=1'),
            'adsad',
          ),
        ),
        new kf.CombinationExpression(
          'c*',
          new kf.CombinationExpression(
            'a+',
            new kf.SummationExpression('a+b', 'x'),
            new kf.SummationExpression('a-b', null, 'y'),
            'dbc',
          ),
          '-def',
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
