## エクスポートしないjsファイルを複数回importする場合の実行順序

10*10 = 100と出力するモジュール(./index.js)をインポート
```js
console.log("start");

import "./index.js";

console.log("===");

import "./index.js";

console.log("end");
```

予想：
start
10*10 = 100
===
end

結果：
10*10= 100
start
===
end

どこでimportしてもimportしたモジュールは初めに実行される
また、再度inportした際は実行されない