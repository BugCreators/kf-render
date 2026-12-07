import createClass from '../../create-class.js';
/**
 * 积分表达式
 */

import IntegrationOperator from '../../operator/integration.js';
import compound from '../compound.js';

var IntegrationExpression = createClass('IntegrationExpression', {
  base: compound,
  constructor: function (integrand, superscript, subscript) {
    compound.__KityConstructor.call(this);

    this.setFlag('Integration');

    this.setOperator(new IntegrationOperator());

    this.setIntegrand(integrand);
    this.setSuperscript(superscript);
    this.setSubscript(subscript);
  },
  setType: function (type) {
    this.getOperator().setType(type);
    return this;
  },
  resetType: function () {
    this.getOperator().resetType();
    return this;
  },
  setIntegrand: function (integrand) {
    this.setOperand(integrand, 0);
  },
  setSuperscript: function (sup) {
    this.setOperand(sup, 1);
  },
  setSubscript: function (sub) {
    this.setOperand(sub, 2);
  },
});

export default IntegrationExpression;
