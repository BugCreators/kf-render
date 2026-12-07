import createClass from '../../create-class.js';
/**
 * 上标表达式
 */

import ScriptOperator from '../../operator/script.js';
import compound from '../compound.js';

export default createClass('ScriptExpression', {
  base: compound,
  constructor: function (operand, superscript, subscript) {
    compound.__KityConstructor.call(this);

    this.setFlag('Script');

    this.setOperator(new ScriptOperator());

    this.setOpd(operand);
    this.setSuperscript(superscript);
    this.setSubscript(subscript);
  },
  setOpd: function (operand) {
    this.setOperand(operand, 0);
  },
  setSuperscript: function (sup) {
    this.setOperand(sup, 1);
  },
  setSubscript: function (sub) {
    this.setOperand(sub, 2);
  },
});
