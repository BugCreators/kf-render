import createClass from './create-class.js';
/*!
 * 所有符号的基类
 * @abstract
 */

import kity from './kity.js';
import GTYPE from './def/gtype.js';

export default createClass('SignGroup', {
  base: kity.Group,
  constructor() {
    kity.Group.__KityConstructor.call(this);

    this.box = new kity.Rect(0, 0, 0, 0);
    this.type = GTYPE.UNKNOWN;

    this.addShape(this.box);

    this.zoom = 1;
  },
  setZoom(zoom) {
    this.zoom = zoom;
  },
  getZoom() {
    return this.zoom;
  },
  setBoxSize(w, h) {
    return this.box.setSize(w, h);
  },
  setBoxWidth(w) {
    return this.box.setWidth(w);
  },
  setBoxHeight(h) {
    return this.box.setHeight(h);
  },
  getType() {
    return this.type;
  },
  getBaseHeight() {
    return this.getHeight();
  },
  getBaseWidth() {
    return this.getWidth();
  },
  addedCall() {},
});
