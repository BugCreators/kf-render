import createClass from '../create-class.js';
/**
 * 上下标操作符
 */

import ScriptController from './common/script-controller.js';
import BaseOperator from './operator.js';

export default createClass('ScriptOperator', {
  base: BaseOperator,
  constructor(operatorName) {
    BaseOperator.__KityConstructor.call(this, operatorName || 'Script');
  },
  applyOperand(operand, sup, sub) {
    const padding = 1;
    const parent = this.parentExpression;
    const space = new ScriptController(this, operand, sup, sub).applySide();

    this.getOperatorShape();

    space && parent.setOffset(space.top, space.bottom);
    parent.expand(4, padding * 2);
    parent.translateElement(2, padding);
  },
});
