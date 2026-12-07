import createClass from '../../../create-class.js';
/**
 * 下标表达式
 */

import script from '../script.js';

export default createClass('SubscriptExpression', {
  base: script,
  constructor: function (operand, subscript) {
    script.__KityConstructor.call(this, operand, null, subscript);

    this.setFlag('Subscript');
  },
});
