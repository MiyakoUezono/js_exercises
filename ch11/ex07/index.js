const pattern = /^(?:[^()]|\([^()]*\))*$/;
console.log(pattern.test("a(b)c")); //true
console.log(pattern.test("a(b))c")); //false
console.log(pattern.test("a(b)c(de)")); //true
console.log(pattern.test("(()(()))")); //false
console.log(pattern.test("((())")); //false