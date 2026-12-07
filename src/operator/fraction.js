import createClass from '../create-class.js';
/**
 * 分数操作符
 */

import kity from '../kity.js';
import config from '../sysconf.js';
import BaseOperator from './operator.js';

var ZOOM = config.zoom;

export default createClass('FractionOperator', {
  base: BaseOperator,
  constructor: function () {
    BaseOperator.__KityConstructor.call(this, 'Fraction');
  },
  applyOperand: function (upOperand, downOperand) {
    upOperand.scale(ZOOM);
    downOperand.scale(ZOOM);

    var upWidth = Math.ceil(upOperand.getWidth()),
      downWidth = Math.ceil(downOperand.getWidth()),
      upHeight = Math.ceil(upOperand.getHeight()),
      downHeight = Math.ceil(downOperand.getHeight()),
      // 分数线overflow值
      overflow = 3,
      // 整体padding
      padding = 1,
      maxWidth = Math.max(upWidth, downWidth),
      maxHeight = Math.max(upHeight, downHeight),
      operatorShape = generateOperator(maxWidth, overflow);

    this.addOperatorShape(operatorShape);
    upOperand.translate((maxWidth - upWidth) / 2 + overflow, 0);
    operatorShape.translate(0, upHeight + 1);
    // 下部不需要偏移
    downOperand.translate(
      (maxWidth - downWidth) / 2 + overflow,
      upHeight + operatorShape.getHeight() + 1 * 2,
    );

    this.parentExpression.setOffset(maxHeight - upHeight, maxHeight - downHeight);

    this.parentExpression.expand(padding * 2, padding * 2);
    this.parentExpression.translateElement(padding, padding);
  },
});

function generateOperator(width, overflow) {
  return new kity.Rect(width + overflow * 2, 1).fill('black');
}
