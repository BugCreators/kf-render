import createClass from '../../create-class.js';
/**
 * 求和表达式
 */

import SummationOperator from '../../operator/summation.js';
import compound from '../compound.js';

export default createClass('SummationExpression', {
  base: compound,
  constructor: function (expr, superscript, subscript) {
    compound.__KityConstructor.call(this);
    this.setFlag('Summation');

    this.setOperator(new SummationOperator());

    this.setExpr(expr);
    this.setSuperscript(superscript);
    this.setSubscript(subscript);
  },
  setExpr: function (expr) {
    this.setOperand(expr, 0);
  },
  setSuperscript: function (sup) {
    this.setOperand(sup, 1);
  },
  setSubscript: function (sub) {
    this.setOperand(sub, 2);
  },
});
