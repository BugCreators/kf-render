import createClass from '../create-class.js';
/**
 * 小括号操作符：()
 */

import kity from '../kity.js';
import Text from '../char/text.js';
import BaseOperator from './operator.js';

export default createClass('BracketsOperator', {
  base: BaseOperator,
  constructor() {
    BaseOperator.__KityConstructor.call(this, 'Brackets');
  },
  applyOperand(exp) {
    generate.call(this, exp);
  },
});

function generate(exp) {
  const left = this.getParentExpression().getLeftSymbol();
  const right = this.getParentExpression().getRightSymbol();
  const fontSize = exp.getFixRenderBox().height;
  const group = new kity.Group();
  let offset = 0;
  const leftOp = new Text(left === '.' ? '' : left, 'KF AMS MAIN').fill('black');
  const rightOp = new Text(right === '.' ? '' : right, 'KF AMS MAIN').fill('black');

  leftOp.setFontSize(fontSize);
  rightOp.setFontSize(fontSize);

  this.addOperatorShape(group.addShape(leftOp).addShape(rightOp));

  offset += leftOp.getFixRenderBox().width;
  exp.translate(offset, 0);
  offset += exp.getFixRenderBox().width;
  rightOp.translate(offset, 0);
}
