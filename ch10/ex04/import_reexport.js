//export_reexport.jsで再エクスポートしたクラス、関数をインポート
import {C, squared} from "./export_reexport.js";

let num = squared(10);
const c = new C(num);
c.method(); //20

