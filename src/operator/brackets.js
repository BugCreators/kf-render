import createClass from '../create-class.js';
/**
 * 小括号操作符：()
 */

import kity from '../kity.js';
import Text from '../char/text.js';
import BaseOperator from './operator.js';

export default createClass('BracketsOperator', {
  base: BaseOperator,
  constructor: function () {
    BaseOperator.__KityConstructor.call(this, 'Brackets');
  },
  applyOperand: function (exp) {
    generate.call(this, exp);
  },
});

function generate(exp) {
  var left = this.getParentExpression().getLeftSymbol(),
    right = this.getParentExpression().getRightSymbol(),
    fontSize = exp.getFixRenderBox().height,
    group = new kity.Group(),
    offset = 0,
    leftOp = new Text(left === '.' ? '' : left, 'KF AMS MAIN').fill('black'),
    rightOp = new Text(right === '.' ? '' : right, 'KF AMS MAIN').fill('black');

  leftOp.setFontSize(fontSize);
  rightOp.setFontSize(fontSize);

  this.addOperatorShape(group.addShape(leftOp).addShape(rightOp));

  offset += leftOp.getFixRenderBox().width;
  exp.translate(offset, 0);
  offset += exp.getFixRenderBox().width;
  rightOp.translate(offset, 0);
}
