import { loadRenderer } from './bootstrap.js';

async function start() {
  const { kf, resourcePath } = await loadRenderer();
  await kf.ResourceManager.ready(
    (Formula) => {
      const formula = new Formula(document.getElementById('container'));

      const exps = [
        new kf.TextExpression(
          '* + - \\amalg\\\\ast\\\\barwedge\\\\bigcirc\\\\bigtriangledown\\\\bigtriangleup\\\\boxdot\\\\boxminus\\\\boxplus\\',
        ),
        new kf.TextExpression(
          '\\boxtimes\\\\bullet\\\\cap\\\\Cap\\\\doublecap\\\\cdot\\\\centerdot\\\\circ\\\\circledast\\\\circledcirc\\\\circleddash\\\\cup\\\\Cup\\\\doublecup\\\\curlyvee\\',
        ),
        new kf.TextExpression(
          '\\curlywedge\\ \\dagger\\ \\ddagger\\ \\diamond\\ \\div\\ \\divideontimes\\ \\dotplus\\ \\doublebarwedge\\ \\gtrdot\\ \\leftthreetimes\\ \\lessdot\\ \\ltimes\\',
        ),
        new kf.TextExpression(
          '\\mp\\\\odot\\\\ominus\\\\oplus\\\\oslash\\\\otimes\\\\pm\\\\rightthreetimes\\\\rtimes\\\\setminus\\\\smallsetminus\\\\sqcap\\\\sqcup\\\\star\\\\times\\',
        ),
        new kf.TextExpression(
          '\\triangleleft\\\\triangleright\\\\uplus\\\\vee\\\\lor\\\\veebar\\\\wedge\\\\land\\\\wr\\',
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
