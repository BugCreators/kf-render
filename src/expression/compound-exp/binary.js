import createClass from '../../create-class.js';
/**
 * 二元操作表达式
 */

import compound from '../compound.js';

export default createClass('BinaryExpression', {
  base: compound,
  constructor: function (firstOperand, lastOperand) {
    compound.__KityConstructor.call(this);

    this.setFirstOperand(firstOperand);
    this.setLastOperand(lastOperand);
  },
  setFirstOperand: function (operand) {
    return this.setOperand(operand, 0);
  },
  getFirstOperand: function () {
    return this.getOperand(0);
  },
  setLastOperand: function (operand) {
    return this.setOperand(operand, 1);
  },
  getLastOperand: function () {
    return this.getOperand(1);
  },
});
