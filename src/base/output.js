import createClass from '../create-class.js';
/*!
 * 输出转换器，提供输出支持
 */

import canvg from '../vendor/canvg.js';

export default createClass('Output', {
  constructor: function (formula) {
    this.formula = formula;
  },
  toJPG: function (cb) {
    toImage(this.formula, 'image/jpeg', cb);
  },
  toPNG: function (cb) {
    toImage(this.formula, 'image/png', cb);
  },
});

function toImage(formula, type, cb) {
  var rectSpace = formula.container.getRenderBox();

  return drawToCanvas(
    formula.node.ownerDocument,
    {
      width: rectSpace.width,
      height: rectSpace.height,
      content: getSVGContent(formula.node),
    },
    type,
    cb,
  );
}

function getSVGContent(svgNode) {
  var tmp = svgNode.ownerDocument.createElement('div'),
    start = [
      '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="',
      svgNode.getAttribute('width'),
      '" height="',
      svgNode.getAttribute('height'),
      '">',
    ];

  tmp.appendChild(svgNode.cloneNode(true));

  return tmp.innerHTML.replace(/<svg[^>]+?>/i, start.join('')).replace(/&nbsp;/g, '');
}

function getImageCanvas(doc, width, height, type) {
  var canvas = doc.createElement('canvas'),
    ctx = canvas.getContext('2d');

  canvas.width = width;
  canvas.height = height;

  if (type !== 'image/png') {
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  return canvas;
}

function drawToCanvas(doc, data, type, cb) {
  var canvas = getImageCanvas(doc, data.width, data.height, type);

  canvas.style.cssText = 'position: absolute; top: 0; left: 100000px; z-index: -1;';

  window.setTimeout(function () {
    doc.body.appendChild(canvas);
    try {
      canvg(canvas, data.content);
    } finally {
      canvas.remove();
    }
    cb(canvas.toDataURL(type));
  }, 0);
}
