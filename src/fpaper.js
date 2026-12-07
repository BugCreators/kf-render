import createClass from './create-class.js';
/**
 * 公式专用paper
 */

import kity from './kity.js';

export default createClass('FPaper', {
  base: kity.Paper,
  constructor(container) {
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
  getZoom() {
    return this.zoom;
  },
  getBaseZoom() {
    return this.baseZoom;
  },
  addShape(shape, pos) {
    return this.container.addShape(shape, pos);
  },
  getBackground() {
    return this.background;
  },
  removeShape(pos) {
    return this.container.removeShape(pos);
  },
  clear() {
    return this.container.clear();
  },
});
