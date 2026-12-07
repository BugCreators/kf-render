import createClass from '../create-class.js';
/**
 * 复合表达式
 * @abstract
 */

import kity from '../kity.js';
import GTYPE from '../def/gtype.js';
import Expression from './expression.js';

export default createClass('CompoundExpression', {
  base: Expression,
  constructor() {
    Expression.__KityConstructor.call(this);

    this.type = GTYPE.COMPOUND_EXP;

    this.operands = [];
    this.operator = null;

    this.operatorBox = new kity.Group();
    this.operatorBox.setAttr('data-type', 'kf-editor-exp-op-box');

    this.operandBox = new kity.Group();
    this.operandBox.setAttr('data-type', 'kf-editor-exp-operand-box');

    this.setChildren(0, this.operatorBox);
    this.setChildren(1, this.operandBox);
  },
  setOperator(operator) {
    if (operator === undefined) {
      return this;
    }

    if (this.operator) {
      this.operator.remove();
    }

    this.operatorBox.addShape(operator);

    this.operator = operator;

    this.operator.setParentExpression(this);

    // 表达式关联到操作符
    operator.expression = this;

    return this;
  },
  getOperator() {
    return this.operator;
  },
  setOperand(operand, index, isWrap) {
    // 不包装操作数
    if (isWrap === false) {
      this.operands[index] = operand;
      return this;
    }

    operand = Expression.wrap(operand);

    if (this.operands[index]) {
      this.operands[index].remove();
    }

    this.operands[index] = operand;

    this.operandBox.addShape(operand);

    return this;
  },
  getOperand(index) {
    return this.operands[index];
  },
  getOperands() {
    return this.operands;
  },
  addedCall() {
    this.operator.applyOperand(...this.operands);
    return this;
  },
});
