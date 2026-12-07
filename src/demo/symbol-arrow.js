import { loadRenderer } from './bootstrap.js';

async function start() {
  const { kf, kity, resourcePath } = await loadRenderer();
  await kf.ResourceManager.ready(
    function (Formula) {
      var formula = new Formula(document.getElementById('container'));

      var exps = [
        new kf.TextExpression(
          '\\circlearrowleft\\\\circlearrowright\\\\curvearrowleft\\\\curvearrowright\\\\downdownarrows\\',
        ),
        new kf.TextExpression(
          '\\downharpoonleft\\\\downharpoonright\\\\hookleftarrow\\\\hookrightarrow\\\\leftarrow\\\\gets\\',
        ),
        new kf.TextExpression(
          '\\Leftarrow\\\\leftarrowtail\\\\leftharpoondown\\\\leftharpoonup\\\\leftleftarrows\\',
        ),
        new kf.TextExpression(
          '\\leftrightarrow\\\\Leftrightarrow\\\\leftrightarrows\\\\leftrightharpoons\\',
        ),
        new kf.TextExpression(
          '\\leftrightsquigarrow\\\\Lleftarrow\\\\longleftarrow\\\\Longleftarrow\\',
        ),
        new kf.TextExpression(
          '\\longleftrightarrow\\\\Longleftrightarrow\\\\longmapsto\\\\longrightarrow\\',
        ),
        new kf.TextExpression(
          '\\Longrightarrow\\\\implies\\\\looparrowleft\\\\looparrowright\\\\Lsh\\\\mapsto\\',
        ),
        new kf.TextExpression(
          '\\multimap\\\\nLeftarrow\\\\nLeftrightarrow\\\\nRightarrow\\\\nearrow\\\\nleftarrow\\',
        ),
        new kf.TextExpression(
          '\\nleftrightarrow\\\\nrightarrow\\\\nwarrow\\\\rightarrow\\\\to\\\\Rightarrow\\',
        ),
        new kf.TextExpression(
          '\\rightarrowtail\\\\rightharpoondown\\\\rightharpoonup\\\\rightleftarrows\\\\rightleftharpoons\\',
        ),
        new kf.TextExpression(
          '\\rightrightarrows\\\\rightsquigarrow\\\\Rrightarrow\\\\Rsh\\\\searrow\\\\swarrow\\',
        ),
        new kf.TextExpression(
          '\\twoheadleftarrow\\\\twoheadrightarrow\\\\upharpoonleft\\\\upharpoonright\\\\restriction\\\\upuparrows\\',
        ),
        new kf.TextExpression(
          '\\uparrow\\ \\Uparrow\\ \\downarrow\\ \\Downarrow\\ \\updownarrow\\ \\Updownarrow\\',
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
