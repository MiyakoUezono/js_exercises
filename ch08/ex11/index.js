//自作関数
function f(){
    console.log("Hello")
}

console.log(f.toString())
/*実行結果
function f(){
    console.log("Hello")
}
*/

//組み込み関数
const g1 = isNaN
console.log(g1.toString())
/*実行結果
function isNaN() { [native code] }
*/

const g2 = console.log
console.log(g2.toString())
/*実行結果
function () { [native code] }
*/