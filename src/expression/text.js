import createClass from '../create-class.js';
/**
 * Text表达式
 */

import Text from '../char/text.js';
import kity from '../kity.js';
import FONT_CONF from '../char/conf.js';
import Expression from './expression.js';

var TextExpression = createClass('TextExpression', {
  base: Expression,
  constructor: function (content, fontFamily) {
    Expression.__KityConstructor.call(this);

    this.fontFamily = fontFamily || FONT_CONF.defaultFont;
    this.setFlag('Text');

    this.content = content + '';

    this.textContent = new Text(this.content, this.fontFamily);

    this.setChildren(0, this.textContent);
    this.setChildren(1, new kity.Rect(0, 0, 0, 0).fill('transparent'));
  },
  setFamily: function (fontFamily) {
    this.textContent.setFamily(fontFamily);
  },
  setFontSize: function (fontSize) {
    this.textContent.setFontSize(fontSize);
  },
  addedCall: function () {
    var box = this.textContent.getFixRenderBox();

    this.getChild(1).setSize(box.width, box.height);
    this.updateBoxSize();
    return this;
  },
});

// 注册文本表达式的打包函数
Expression.registerWrap('text', function (operand) {
  var operandType = typeof operand;

  if (operandType === 'number' || operandType === 'string') {
    operand = new TextExpression(operand);
  }

  return operand;
});

export default TextExpression;
