import createClass from '../create-class.js';
/**
 * 分数操作符
 */

import kity from '../kity.js';
import config from '../sysconf.js';
import BaseOperator from './operator.js';

const ZOOM = config.zoom;

export default createClass('FractionOperator', {
  base: BaseOperator,
  constructor() {
    BaseOperator.__KityConstructor.call(this, 'Fraction');
  },
  applyOperand(upOperand, downOperand) {
    upOperand.scale(ZOOM);
    downOperand.scale(ZOOM);

    const upWidth = Math.ceil(upOperand.getWidth());
    const downWidth = Math.ceil(downOperand.getWidth());
    const upHeight = Math.ceil(upOperand.getHeight());
    const downHeight = Math.ceil(downOperand.getHeight());
    // 分数线overflow值
    const overflow = 3;
    // 整体padding
    const padding = 1;
    const maxWidth = Math.max(upWidth, downWidth);
    const maxHeight = Math.max(upHeight, downHeight);
    const operatorShape = generateOperator(maxWidth, overflow);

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
