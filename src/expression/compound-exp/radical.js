import createClass from '../../create-class.js';
/**
 * 方根表达式
 */

import RadicalOperator from '../../operator/radical.js';
import binary from './binary.js';

export default createClass('RadicalExpression', {
  base: binary,
  constructor: function (radicand, exponent) {
    binary.__KityConstructor.call(this, radicand, exponent);

    this.setFlag('Radicand');

    this.setOperator(new RadicalOperator());
  },
  setRadicand: function (operand) {
    return this.setFirstOperand(operand);
  },
  getRadicand: function () {
    return this.getFirstOperand();
  },
  setExponent: function (operand) {
    return this.setLastOperand(operand);
  },
  getExponent: function () {
    return this.getLastOperand();
  },
});
