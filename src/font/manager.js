/*!
 * 字体管理器
 */

import config from '../sysconf.js';

const FONT_LIST = {};
const CONF = config.font.list;

for (const fontData of Object.values(CONF)) {
  FONT_LIST[fontData.meta.fontFamily] = fontData;
}

export default {
  getFontList() {
    return FONT_LIST;
  },

  getCharacterValue(key, fontFamily) {
    if (!FONT_LIST[fontFamily]) {
      return null;
    }
    return FONT_LIST[fontFamily].map[key] || null;
  },
};
