import createClass from '../create-class.js';
/**
 * 函数操作符
 */

import Text from '../char/text.js';
import ScriptController from './common/script-controller.js';
import BaseOperator from './operator.js';

export default createClass('FunctionOperator', {
  base: BaseOperator,
  constructor: function (funcName) {
    BaseOperator.__KityConstructor.call(this, 'Function: ' + funcName);

    this.funcName = funcName;
  },
  applyOperand: function (expr, sup, sub) {
    var opShape = generateOperator.call(this),
      expBox = expr.getFixRenderBox(),
      scriptHanlder = this.parentExpression.isSideScript() ? 'applySide' : 'applyUpDown',
      space = new ScriptController(this, opShape, sup, sub, {
        zoom: 0.5,
      })[scriptHanlder](),
      padding = 5,
      diff = (space.height + space.top + space.bottom - expBox.height) / 2;

    // 应用偏移， 使图形在正确的位置上
    opShape.translate(0, space.top);
    sup.translate(0, space.top);
    sub.translate(0, space.top);

    if (diff >= 0) {
      expr.translate(space.width + padding, diff);
    } else {
      diff = -diff;
      opShape.translate(0, diff);
      sup.translate(0, diff);
      sub.translate(0, diff);
      expr.translate(space.width + padding, 0);
    }

    // 只扩展左边， 不扩展右边， 所以padding不 *2
    this.parentExpression.expand(padding, padding * 2);
    this.parentExpression.translateElement(padding, padding);
  },
});

/* 返回操作符对象 */
function generateOperator() {
  var opShape = new Text(this.funcName, 'KF AMS ROMAN');
  this.addOperatorShape(opShape);
  opShape.getBaseline = function () {
    return opShape.getFixRenderBox().height;
  };
  opShape.getMeanline = function () {
    return 0;
  };

  return opShape;
}
