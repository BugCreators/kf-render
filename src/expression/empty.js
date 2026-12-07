import createClass from '../create-class.js';
/**
 * 空表达式
 * 该表达式主要用途是用于站位
 */

import config from '../sysconf.js';
import Expression from './expression.js';

var FONT_CONF = config.font,
  EmptyExpression = createClass('EmptyExpression', {
    base: Expression,
    constructor: function () {
      Expression.__KityConstructor.call(this);

      this.setFlag('Empty');
    },
    getRenderBox: function () {
      return {
        width: 0,
        height: FONT_CONF.spaceHeight,
        x: 0,
        y: 0,
      };
    },
  });

EmptyExpression.isEmpty = function (target) {
  return target instanceof EmptyExpression;
};

// 注册打包函数
Expression.registerWrap('empty', function (operand) {
  if (operand === null || operand === undefined) {
    return new EmptyExpression();
  }
});

export default EmptyExpression;
