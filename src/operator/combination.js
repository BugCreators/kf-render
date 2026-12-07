import createClass from '../create-class.js';
/**
 * 组合操作符
 * 操作多个表达式组合在一起
 */

import kity from '../kity.js';
import BaseOperator from './operator.js';

export default createClass('CombinationOperator', {
  base: BaseOperator,
  constructor() {
    BaseOperator.__KityConstructor.call(this, 'Combination');
  },
  applyOperand(...operands) {
    // 偏移量
    let offsetX = 0;
    // 操作对象最大高度
    let maxHeight = 0;
    // 垂直距离最大偏移
    let maxOffsetTop = 0;
    let maxOffsetBottom = 0;
    const cached = [];

    kity.Utils.each(operands, (operand) => {
      const box = operand.getFixRenderBox();
      const offsetY = operand.getOffset();

      cached.push(box);
      maxOffsetTop = Math.max(offsetY.top, maxOffsetTop);
      maxOffsetBottom = Math.max(offsetY.bottom, maxOffsetBottom);
      maxHeight = Math.max(box.height, maxHeight);
    });

    kity.Utils.each(operands, (operand, index) => {
      const box = cached[index];

      operand.translate(offsetX - box.x, (maxHeight - (box.y + box.height)) / 2);

      offsetX += box.width;
    });

    this.parentExpression.setOffset(maxOffsetTop, maxOffsetBottom);
    this.parentExpression.updateBoxSize();
  },
});
