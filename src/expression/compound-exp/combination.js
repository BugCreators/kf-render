import createClass from '../../create-class.js';
/**
 * 组合表达式
 * 可以组合多个表达式
 */

import kity from '../../kity.js';
import config from '../../sysconf.js';
import CombinationOperator from '../../operator/combination.js';
import compound from '../compound.js';

var FONT_CONF = config.font;

export default createClass('CombinationExpression', {
  base: compound,
  constructor: function () {
    compound.__KityConstructor.call(this);

    this.setFlag('Combination');

    this.setOperator(new CombinationOperator());

    kity.Utils.each(
      arguments,
      function (operand, index) {
        this.setOperand(operand, index);
      },
      this,
    );
  },
  getRenderBox: function (refer) {
    var rectBox = compound.prototype.getRenderBox.call(this, refer);

    if (this.getOperands().length === 0) {
      rectBox.height = FONT_CONF.spaceHeight;
    }

    return rectBox;
  },
  getBaseline: function (refer) {
    var maxBaseline = 0,
      operands = this.getOperands();

    if (operands.length === 0) {
      return compound.prototype.getBaseline.call(this, refer);
    }

    kity.Utils.each(operands, function (operand) {
      maxBaseline = Math.max(operand.getBaseline(refer), maxBaseline);
    });

    return maxBaseline;
  },
  getMeanline: function (refer) {
    var minMeanline = 10000000,
      operands = this.getOperands();

    if (operands.length === 0) {
      return compound.prototype.getMeanline.call(this, refer);
    }

    kity.Utils.each(operands, function (operand) {
      minMeanline = Math.min(operand.getMeanline(refer), minMeanline);
    });

    return minMeanline;
  },
});
