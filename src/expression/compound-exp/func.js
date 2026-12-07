import createClass from '../../create-class.js';
/**
 * 函数表达式
 */

import config from '../../sysconf.js';
import FunctionOperator from '../../operator/func.js';
import compound from '../compound.js';

var FUNC_CONF = config.func;

export default createClass('FunctionExpression', {
  base: compound,
  constructor: function (funcName, expr, sup, sub) {
    compound.__KityConstructor.call(this);

    this.setFlag('Func');
    this.funcName = funcName;

    this.setOperator(new FunctionOperator(funcName));

    this.setExpr(expr);
    this.setSuperscript(sup);
    this.setSubscript(sub);
  },
  isSideScript: function () {
    return !FUNC_CONF['ud-script'][this.funcName];
  },
  setExpr: function (expr) {
    return this.setOperand(expr, 0);
  },
  setSuperscript: function (sub) {
    return this.setOperand(sub, 1);
  },
  setSubscript: function (sub) {
    return this.setOperand(sub, 2);
  },
});
