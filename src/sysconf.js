/*!
 * 系统项目配置文件.
 */

import kfAmsMain from './font/map/kf-ams-main.js';
import kfAmsCal from './font/map/kf-ams-cal.js';
import kfAmsFrak from './font/map/kf-ams-frak.js';
import kfAmsBb from './font/map/kf-ams-bb.js';
import kfAmsRoman from './font/map/kf-ams-roman.js';

export default {
  zoom: 0.66,

  font: {
    meanline: Math.round((380 / 1000) * 50),
    baseline: Math.round((800 / 1000) * 50),
    baseHeight: 50,
    // 系统字体列表
    list: [kfAmsMain, kfAmsCal, kfAmsFrak, kfAmsBb, kfAmsRoman],
  },

  /*------------------------- 资源配置*/
  resource: {
    path: 'resource/',
  },

  // 函数相关配置
  func: {
    // 上下标在函数名上下两侧的函数列表
    'ud-script': {
      limit: true,
    },
  },
};
