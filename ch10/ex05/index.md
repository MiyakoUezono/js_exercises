## Nodeのモジュール方式の場合
エクスポート元の関数、クラスの名前を変更しても問題なく動いた

## ES6のモジュール方式の場合
・デフォルトエクスポート
エクスポート元のクラスの名前を変更しても問題なく動いた
(エクスポート側の新たな名前renamedCは参照せず、インポートする際にローカルな名前Cを指定するため)

・名前変更を伴うインポート
エラーが発生(インポートするとき、asの左側はモジュール側の名前を参照するため)
C:\Users\r00528099\study-js-exercises-public-main\exercises\ch10\ex05>node import_rename.js
file:///C:/Users/r00528099/study-js-exercises-public-main/exercises/ch10/ex05/import_rename.js:3
import {C, func as squared} from "./export_rename.js";
        ^
SyntaxError: The requested module './export_rename.js' does not provide an export named 'C'

・再エクスポート
エラーが発生
C:\Users\r00528099\study-js-exercises-public-main\exercises\ch10\ex05>node import_reexport.js
file:///C:/Users/r00528099/study-js-exercises-public-main/exercises/ch10/ex05/export_reexport.js:2
export { C } from "./export_default.js";
         ^
SyntaxError: The requested module './export_default.js' does not provide an export named 'C'