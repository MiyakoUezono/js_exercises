//export.cjsからエクスポートしたクラスと関数をもつオブジェクト全体をstatsとしてインポートする
const stats = require('./export.cjs');

let number = stats.func(10);
const c1 = new stats.c(number);
c1.method();
