import createClass from '../create-class.js';
import FontManager from './manager.js';
import config from '../sysconf.js';
import characters from '../char/char-list.js';
import checker from './checker-tpl.js';

const FONT_CONF = config.font;

export default createClass('FontInstaller', {
  constructor: function (doc, resource = 'resource/') {
    this.doc = doc;
    this.resource = resource;
  },
  mount: async function (callback) {
    const nodes = [];
    try {
      await Promise.all(
        Object.values(FontManager.getFontList()).map(async (fontInfo) => {
          const file = fontInfo.meta.src.split('/').pop();
          const url = new URL(file, new URL(this.resource, this.doc.baseURI)).href;
          fontInfo.meta.src = url;
          const style = this.doc.createElement('style');
          style.textContent =
            '@font-face { font-family: ' +
            JSON.stringify(fontInfo.meta.fontFamily) +
            '; src: url(' +
            JSON.stringify(url) +
            ') format("woff"); }';
          this.doc.head.appendChild(style);
          nodes.push(style);
          const loaded = await this.doc.fonts.load(
            '50px ' + JSON.stringify(fontInfo.meta.fontFamily),
            characters.join(''),
          );
          if (!loaded.length) throw new Error('Font could not be loaded: ' + url);
        }),
      );
      initFontSystemInfo(this.doc);
      callback?.();
    } catch (error) {
      nodes.forEach((node) => node.remove());
      throw error;
    }
  },
});

function initFontSystemInfo(doc) {
  var tmpNode = doc.createElement('div');

  tmpNode.style.cssText = 'position: absolute; top: 0; left: -100000px;';
  tmpNode.innerHTML = checker.join('');

  doc.body.appendChild(tmpNode);

  var rectBox = tmpNode.getElementsByTagName('text')[0].getBBox();

  // text实际占用空间
  FONT_CONF.spaceHeight = rectBox.height;

  // text顶部空间
  FONT_CONF.topSpace = -rectBox.y - FONT_CONF.baseline;
  FONT_CONF.bottomSpace = FONT_CONF.spaceHeight - FONT_CONF.topSpace - FONT_CONF.baseHeight;

  // text偏移值
  FONT_CONF.offset = FONT_CONF.baseline + FONT_CONF.topSpace;

  // baseline比例
  FONT_CONF.baselinePosition = (FONT_CONF.topSpace + FONT_CONF.baseline) / FONT_CONF.spaceHeight;
  // meanline比例
  FONT_CONF.meanlinePosition = (FONT_CONF.topSpace + FONT_CONF.meanline) / FONT_CONF.spaceHeight;

  // 上下延伸性比例
  FONT_CONF.ascenderPosition = FONT_CONF.topSpace / FONT_CONF.spaceHeight;
  FONT_CONF.descenderPosition = (FONT_CONF.topSpace + FONT_CONF.baseHeight) / FONT_CONF.spaceHeight;

  doc.body.removeChild(tmpNode);
}
