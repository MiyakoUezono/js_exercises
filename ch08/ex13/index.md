
```js
function f(input) {
  const f = new Function(`return "Hello, " + ${input}`);
  console.log(f());
}

console.log(Math.max(1,3)) //3

f(`(() => {globalThis.Math={"Hello":123}})()`)
console.log(Math.max(1,3)) //TypeError: Math.max is not a function
console.log(Math.max) //undefined
console.log(Math["Hello"])//123
```

`new Function()`はグローバルスコープをもつ。
そのため、グローバルオブジェクトのwritableなプロパティは書き換えることができる

例えば、グローバルオブジェクトglobalThisのプロパティMathを書き換えてみる。
- `f()`実行前は、Mathのmax()メソッドが関数として動く
- `f()`でMathのプロパティを書き換えることで、max()メソッドは使用できなくなる(undefinedとなる)


