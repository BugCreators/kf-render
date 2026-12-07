import kity from './kity.js';
import Formula from './formula.js';
import ResourceManager from './resource-manager.js';
import FontManager from './font/manager.js';
import Operator from './operator/operator.js';
import Expression from './expression/expression.js';
import CompoundExpression from './expression/compound.js';
import TextExpression from './expression/text.js';
import EmptyExpression from './expression/empty.js';
import CombinationExpression from './expression/compound-exp/combination.js';
import FunctionExpression from './expression/compound-exp/func.js';
import FractionExpression from './expression/compound-exp/fraction.js';
import IntegrationExpression from './expression/compound-exp/integration.js';
import RadicalExpression from './expression/compound-exp/radical.js';
import ScriptExpression from './expression/compound-exp/script.js';
import SuperscriptExpression from './expression/compound-exp/binary-exp/superscript.js';
import SubscriptExpression from './expression/compound-exp/binary-exp/subscript.js';
import SummationExpression from './expression/compound-exp/summation.js';
import BracketsExpression from './expression/compound-exp/brackets.js';

kity.extendClass(kity.Shape, {
  getFixRenderBox() {
    return this.getRenderBox(this.container.container);
  },
  getTranslate() {
    return this.transform.translate;
  },
});
function hasLatexSymbol(name) {
  return !!FontManager.getCharacterValue(name, 'KF AMS MAIN');
}

const api = {
  Formula,
  ResourceManager,
  hasLatexSymbol,
  Operator,
  Expression,
  CompoundExpression,
  TextExpression,
  EmptyExpression,
  CombinationExpression,
  FunctionExpression,
  FractionExpression,
  IntegrationExpression,
  RadicalExpression,
  ScriptExpression,
  SuperscriptExpression,
  SubscriptExpression,
  SummationExpression,
  BracketsExpression,
};
window.kf ??= {};
Object.assign(window.kf, api);
export {
  Formula,
  ResourceManager,
  hasLatexSymbol,
  Operator,
  Expression,
  CompoundExpression,
  TextExpression,
  EmptyExpression,
  CombinationExpression,
  FunctionExpression,
  FractionExpression,
  IntegrationExpression,
  RadicalExpression,
  ScriptExpression,
  SuperscriptExpression,
  SubscriptExpression,
  SummationExpression,
  BracketsExpression,
};
export default api;
