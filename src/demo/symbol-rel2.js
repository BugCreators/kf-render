import { loadRenderer } from './bootstrap.js';

async function start() {
  const { kf, resourcePath } = await loadRenderer();
  await kf.ResourceManager.ready(
    (Formula) => {
      const formula = new Formula(document.getElementById('container'));

      const exps = [
        new kf.TextExpression(
          '\\backepsilon\\\\because\\\\between\\\\blacktriangleleft\\\\blacktriangleright\\\\bowtie\\',
        ),
        new kf.TextExpression(
          '\\dashv\\\\frown\\\\in\\\\mid\\\\models\\\\ni\\\\owns\\\\nmid\\\\notin\\\\nparallel\\',
        ),
        new kf.TextExpression(
          '\\nshortmid\\\\nshortparallel\\\\nsubseteq\\\\nsubseteqq\\\\nsupseteq\\\\nsupseteqq\\',
        ),
        new kf.TextExpression(
          '\\ntriangleleft\\\\ntrianglelefteq\\\\ntriangleright\\\\ntrianglerighteq\\\\nvdash\\',
        ),
        new kf.TextExpression(
          '\\nVdash\\\\nvDash\\\\nVDash\\\\parallel\\\\perp\\\\pitchfork\\\\propto\\\\shortmid\\',
        ),
        new kf.TextExpression(
          '\\shortparallel\\\\smallfrown\\\\smallsmile\\\\smile\\\\sqsubset\\\\sqsubseteq\\\\sqsupset\\',
        ),
        new kf.TextExpression(
          '\\sqsupseteq\\\\subset\\\\Subset\\\\subseteq\\\\subseteqq\\\\subsetneq\\\\subsetneqq\\\\supset\\',
        ),
        new kf.TextExpression(
          '\\Supset\\\\supseteq\\\\supseteqq\\\\supsetneq\\\\supsetneqq\\\\therefore\\\\trianglelefteq\\',
        ),
        new kf.TextExpression(
          '\\trianglerighteq\\\\varpropto\\\\varsubsetneq\\\\varsubsetneqq\\\\varsupsetneq\\',
        ),
        new kf.TextExpression(
          '\\varsupsetneqq\\\\vartriangle\\\\vartriangleleft\\\\vartriangleright\\\\vdash\\\\Vdash\\\\vDash\\\\Vvdash\\',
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
