import createClass from '../../create-class.js';
/**
 * 自动增长括号表达式
 */

import BracketsOperator from '../../operator/brackets.js';
import compound from '../compound.js';

export default createClass('BracketsExpression', {
  base: compound,
  constructor: function (left, right, exp) {
    compound.__KityConstructor.call(this);

    this.setFlag('Brackets');

    // 参数整理
    if (arguments.length === 2) {
      exp = right;
      right = left;
    }

    this.leftSymbol = left;
    this.rightSymbol = right;

    this.setOperator(new BracketsOperator());
    this.setOperand(exp, 0);
  },
  getLeftSymbol: function () {
    return this.leftSymbol;
  },
  getRightSymbol: function () {
    return this.rightSymbol;
  },
});
