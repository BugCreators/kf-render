import createClass from '../../create-class.js';
/**
 * 上标表达式
 */

import ScriptOperator from '../../operator/script.js';
import compound from '../compound.js';

export default createClass('ScriptExpression', {
  base: compound,
  constructor(operand, superscript, subscript) {
    compound.__KityConstructor.call(this);

    this.setFlag('Script');

    this.setOperator(new ScriptOperator());

    this.setOpd(operand);
    this.setSuperscript(superscript);
    this.setSubscript(subscript);
  },
  setOpd(operand) {
    this.setOperand(operand, 0);
  },
  setSuperscript(sup) {
    this.setOperand(sup, 1);
  },
  setSubscript(sub) {
    this.setOperand(sub, 2);
  },
});
