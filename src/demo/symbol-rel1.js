import { loadRenderer } from './bootstrap.js';

async function start() {
  const { kf, kity, resourcePath } = await loadRenderer();
  await kf.ResourceManager.ready(
    function (Formula) {
      var formula = new Formula(document.getElementById('container'));

      var exps = [
        new kf.TextExpression('<=>\\approx\\\\approxeq\\\\asymp\\\\backsim\\\\backsimeq\\'),
        new kf.TextExpression(
          '\\bumpeq\\\\Bumpeq\\\\circeq\\\\cong\\\\curlyeqprec\\\\curlyeqsucc\\',
        ),
        new kf.TextExpression(
          '\\doteq\\\\doteqdot\\\\Doteq\\\\eqcirc\\\\eqsim\\\\eqslantgtr\\\\eqslantless\\',
        ),
        new kf.TextExpression(
          '\\equiv\\\\fallingdotseq\\\\geq\\\\ge\\\\geqq\\\\geqslant\\\\gg\\\\ggg\\',
        ),
        new kf.TextExpression(
          '\\gggtr\\\\gnapprox\\\\gneq\\\\gneqq\\\\gnsim\\\\gtrapprox\\\\gtreqless\\',
        ),
        new kf.TextExpression(
          '\\gtreqqless\\\\gtrless\\\\gtrsim\\\\gvertneqq\\\\leq\\\\le\\\\leqq\\',
        ),
        new kf.TextExpression(
          '\\leqslant\\\\lessapprox\\\\lesseqgtr\\\\lesseqqgtr\\\\lessgtr\\\\lesssim\\',
        ),
        new kf.TextExpression(
          '\\ll\\\\lll\\\\llless\\\\lnapprox\\\\lneq\\\\lneqq\\\\lnsim\\\\lvertneqq\\',
        ),
        new kf.TextExpression(
          '\\ncong\\\\neq\\\\ne\\\\nequiv\\\\ngeq\\\\ngeqq\\\\ngeqslant\\\\ngtr\\\\nleq\\\\nleqq\\',
        ),
        new kf.TextExpression(
          '\\nleqslant\\\\nless\\\\nprec\\\\npreceq\\\\nsim\\\\nsucc\\\\nsucceq\\\\prec\\',
        ),
        new kf.TextExpression(
          '\\precapprox\\\\preccurlyeq\\\\preceq\\\\precnapprox\\\\precneqq\\\\precnsim\\',
        ),
        new kf.TextExpression(
          '\\precsim\\\\risingdotseq\\\\sim\\\\simeq\\\\succ\\\\succapprox\\\\succcurlyeq\\',
        ),
        new kf.TextExpression(
          '\\succeq\\\\succnapprox\\\\succneqq\\\\succnsim\\\\succsim\\\\thickapprox\\',
        ),
        new kf.TextExpression('\\thicksim\\\\triangleq\\'),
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
