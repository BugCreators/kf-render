/*!
 * 字体管理器
 */

import kity from '../kity.js';
import config from '../sysconf.js';

var FONT_LIST = {},
  CONF = config.font.list;

// init
(function () {
  kity.Utils.each(CONF, function (fontData) {
    FONT_LIST[fontData.meta.fontFamily] = fontData;
  });
})();

export default {
  getFontList: function () {
    return FONT_LIST;
  },

  getCharacterValue: function (key, fontFamily) {
    if (!FONT_LIST[fontFamily]) {
      return null;
    }
    return FONT_LIST[fontFamily].map[key] || null;
  },
};
