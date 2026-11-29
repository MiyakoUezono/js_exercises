


function f(input) {
  const f = new Function(`return "Hello, " + ${input}`);
  console.log(f());
}

console.log(Math.max(1,3)) //3

f(`(() => {globalThis.Math={"Hello":123}})()`)
console.log(Math.max(1,3)) //エラー
console.log(Math["Hello"])//123
