import createClass from '../../create-class.js';
/**
 * 分数表达式
 */

import FractionOperator from '../../operator/fraction.js';
import binary from './binary.js';

export default createClass('FractionExpression', {
  base: binary,
  constructor: function (upOperand, downOperand) {
    binary.__KityConstructor.call(this, upOperand, downOperand);

    this.setFlag('Fraction');

    this.setOperator(new FractionOperator());
  },
  getBaseline: function (refer) {
    var downOperand = this.getOperand(1),
      rectBox = downOperand.getRenderBox(refer);
    return rectBox.y + downOperand.getBaselineProportion() * rectBox.height;
  },
  getMeanline: function (refer) {
    var upOperand = this.getOperand(0),
      rectBox = upOperand.getRenderBox(refer);
    return upOperand.getMeanlineProportion() * rectBox.height;
  },
});
