import createClass from '../../create-class.js';
/**
 * 分数表达式
 */

import FractionOperator from '../../operator/fraction.js';
import binary from './binary.js';

export default createClass('FractionExpression', {
  base: binary,
  constructor(upOperand, downOperand) {
    binary.__KityConstructor.call(this, upOperand, downOperand);

    this.setFlag('Fraction');

    this.setOperator(new FractionOperator());
  },
  getBaseline(refer) {
    const downOperand = this.getOperand(1);
    const rectBox = downOperand.getRenderBox(refer);
    return rectBox.y + downOperand.getBaselineProportion() * rectBox.height;
  },
  getMeanline(refer) {
    const upOperand = this.getOperand(0);
    const rectBox = upOperand.getRenderBox(refer);
    return upOperand.getMeanlineProportion() * rectBox.height;
  },
});
