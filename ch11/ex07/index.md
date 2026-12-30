## 括弧の対応が正しい文字列かどうか判定する正規表現

結果
()が入れ子になっている場合は判定できない
jsの正規表現には再帰がないため、任意の深さの()は判定できない

()が入れ子になっていない場合、判定可能な正規表現
```js
const pattern = /^(?:[^()]|\([^()]*\))*$/;
console.log(pattern.test("a(b)c")); //true
console.log(pattern.test("a(b))c")); //false
console.log(pattern.test("a(b)c(de)")); //true
console.log(pattern.test("(()(()))")); //false
console.log(pattern.test("((())")); //false
```
`^` 文字列の先頭
`(?:)*` (?:)内を0回以上繰り返す
`[^()]` ()以外の文字列
または、
`\([^()]*\)` 対応する()と、その中に[^()]* 0個以上の()以外の文字列
`$` 文字列の最後