import createClass from '../create-class.js';
/**
 * 文本
 */

import kity from '../kity.js';
import config from '../sysconf.js';
import FontManager from '../font/manager.js';
import TextFactory from './text-factory.js';
import signgroup from '../signgroup.js';

const FONT_CONF = config.font;

export default createClass('Text', {
  base: signgroup,
  constructor(content, fontFamily) {
    signgroup.__KityConstructor.call(this);

    this.fontFamily = fontFamily;
    this.fontSize = 50;
    this.content = content || '';

    // 移除多余的节点
    this.box.remove();

    this.translationContent = this.translation(this.content);

    this.contentShape = new kity.Group();
    this.contentNode = this.createContent();
    this.contentShape.addShape(this.contentNode);

    this.addShape(this.contentShape);
  },
  createContent() {
    const contentNode = TextFactory.create(this.translationContent);

    contentNode.setAttr({
      'font-family': this.fontFamily,
      'font-size': 50,
      x: 0,
      y: FONT_CONF.offset,
    });

    return contentNode;
  },
  setFamily(fontFamily) {
    this.fontFamily = fontFamily;
    this.contentNode.setAttr('font-family', fontFamily);
  },
  setFontSize(fontSize) {
    this.fontSize = fontSize;
    this.contentNode.setAttr('font-size', `${fontSize}px`);
    this.contentNode.setAttr('y', (fontSize / 50) * FONT_CONF.offset);
  },
  getBaseHeight() {
    const chars = this.contentShape.getItems();
    let currentChar = null;
    let index = 0;
    let height = 0;

    while ((currentChar = chars[index])) {
      height = Math.max(height, currentChar.getHeight());
      index++;
    }

    return height;
  },
  translation(content) {
    const fontFamily = this.fontFamily;

    // 首先特殊处理掉两个相连的"`"符号
    return content.replace(/``/g, '\u201c').replace(/\\([a-zA-Z,]+)\\/g, (match, input) => {
      if (input === ',') {
        return ' ';
      }

      const data = FontManager.getCharacterValue(input, fontFamily);

      if (!data) {
        return '';
      }

      return data;
    });
  },
});
