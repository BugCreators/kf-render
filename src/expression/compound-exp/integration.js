import createClass from '../../create-class.js';
/**
 * 积分表达式
 */

import IntegrationOperator from '../../operator/integration.js';
import compound from '../compound.js';

const IntegrationExpression = createClass('IntegrationExpression', {
  base: compound,
  constructor(integrand, superscript, subscript) {
    compound.__KityConstructor.call(this);

    this.setFlag('Integration');

    this.setOperator(new IntegrationOperator());

    this.setIntegrand(integrand);
    this.setSuperscript(superscript);
    this.setSubscript(subscript);
  },
  setType(type) {
    this.getOperator().setType(type);
    return this;
  },
  resetType() {
    this.getOperator().resetType();
    return this;
  },
  setIntegrand(integrand) {
    this.setOperand(integrand, 0);
  },
  setSuperscript(sup) {
    this.setOperand(sup, 1);
  },
  setSubscript(sub) {
    this.setOperand(sub, 2);
  },
});

export default IntegrationExpression;
