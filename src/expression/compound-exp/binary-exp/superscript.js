import createClass from '../../../create-class.js';
/**
 * 上标表达式
 */

import script from '../script.js';

export default createClass('SuperscriptExpression', {
  base: script,
  constructor: function (operand, superscript) {
    script.__KityConstructor.call(this, operand, superscript, null);

    this.setFlag('Superscript');
  },
});
