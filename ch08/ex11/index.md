##自作関数
```js
function f(){
    console.log("Hello")
}

console.log(f.toString())
```
実行結果
function f(){
    console.log("Hello")
}
関数のソースコード全体が返る


##組み込み関数
```js
const g1 = isNaN
console.log(g1.toString())
```
実行結果
function isNaN() { [native code] }
関数本体部分は[native code]

```js
const g2 = console.log
console.log(g2.toString())
```
実行結果
function () { [native code] }
関数本体部分は[native code]