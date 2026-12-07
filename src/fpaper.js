import createClass from './create-class.js';
/**
 * 公式专用paper
 */

import kity from './kity.js';

export default createClass('FPaper', {
  base: kity.Paper,
  constructor: function (container) {
    kity.Paper.__KityConstructor.call(this, container);

    this.doc = container.ownerDocument;
    this.container = new kity.Group();
    this.container.setAttr('data-type', 'kf-container');

    this.background = new kity.Group();
    this.background.setAttr('data-type', 'kf-bg');

    this.baseZoom = 1;
    this.zoom = 1;

    kity.Paper.prototype.addShape.call(this, this.background);
    kity.Paper.prototype.addShape.call(this, this.container);
  },
  getZoom: function () {
    return this.zoom;
  },
  getBaseZoom: function () {
    return this.baseZoom;
  },
  addShape: function (shape, pos) {
    return this.container.addShape(shape, pos);
  },
  getBackground: function () {
    return this.background;
  },
  removeShape: function (pos) {
    return this.container.removeShape(pos);
  },
  clear: function () {
    return this.container.clear();
  },
});
