import createClass from '../../create-class.js';
/**
 * 自动增长括号表达式
 */

import BracketsOperator from '../../operator/brackets.js';
import compound from '../compound.js';

export default createClass('BracketsExpression', {
  base: compound,
  constructor(...operands) {
    compound.__KityConstructor.call(this);

    this.setFlag('Brackets');

    // 参数整理
    const [left] = operands;
    const right = operands.length === 2 ? left : operands[1];
    const exp = operands.length === 2 ? operands[1] : operands[2];

    this.leftSymbol = left;
    this.rightSymbol = right;

    this.setOperator(new BracketsOperator());
    this.setOperand(exp, 0);
  },
  getLeftSymbol() {
    return this.leftSymbol;
  },
  getRightSymbol() {
    return this.rightSymbol;
  },
});
