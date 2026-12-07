import createClass from '../../create-class.js';
/**
 * 二元操作表达式
 */

import compound from '../compound.js';

export default createClass('BinaryExpression', {
  base: compound,
  constructor(firstOperand, lastOperand) {
    compound.__KityConstructor.call(this);

    this.setFirstOperand(firstOperand);
    this.setLastOperand(lastOperand);
  },
  setFirstOperand(operand) {
    return this.setOperand(operand, 0);
  },
  getFirstOperand() {
    return this.getOperand(0);
  },
  setLastOperand(operand) {
    return this.setOperand(operand, 1);
  },
  getLastOperand() {
    return this.getOperand(1);
  },
});
