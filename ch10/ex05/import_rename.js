//名前変更を伴うインポート
import {func as twice} from "./export_default.js";
import {C, func as squared} from "./export_rename.js";

let num = twice(10);
const c1 = new C(num);
c1.method(); //100

let num2 = squared(10);
const c2 = new C(num2);
c2.method(); //20

