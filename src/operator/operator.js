import createClass from '../create-class.js';
/**
 * 操作符抽象类
 * @abstract
 */

import kity from '../kity.js';
import GTYPE from '../def/gtype.js';
import signgroup from '../signgroup.js';

export default createClass('Operator', {
  base: signgroup,
  constructor: function (operatorName) {
    signgroup.__KityConstructor.call(this);

    this.type = GTYPE.OP;

    // 该操作符所属的表达式
    this.parentExpression = null;

    // 操作符名称
    this.operatorName = operatorName;

    // 操作符图形
    this.operatorShape = new kity.Group();

    this.addShape(this.operatorShape);
  },
  applyOperand: function () {
    throw new Error('applyOperand is abstract');
  },
  setParentExpression: function (exp) {
    this.parentExpression = exp;
  },
  getParentExpression: function () {
    return this.parentExpression;
  },
  clearParentExpression: function () {
    this.parentExpression = null;
  },
  addOperatorShape: function (shpae) {
    return this.operatorShape.addShape(shpae);
  },
  getOperatorShape: function () {
    return this.operatorShape;
  },
});
