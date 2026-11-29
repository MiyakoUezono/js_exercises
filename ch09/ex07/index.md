## 修正前テストコード実行結果
#push：テストOK
#pushAll：テストNG
AssertionError: expected 4 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 4

子クラスでpushAllメソッドを呼び出すと、まず親クラスのpushAllメソッドが呼び出される
```js
pushAll(...items) {
    super.pushAll(...items);
    this.#pushCount += items.length;
  }
```
  親クラスのpushAllメソッドではthis.pushが呼ばれる。
  このときのthisは子のインスタンスを指す(子クラスInstrumentedSimpleListでpush()をオーバーライドしているため)
  ```js
  pushAll(...items) {
    items.forEach((item) => this.push(item));
  }
  ```
  InstrumentedSimpleListのpushは、親クラスのpush()を呼び出した後、#pushCountの数を＋１する
  ```js
  push(item) {
    super.push(item);
    this.#pushCount++;
  }
  ```
  よって、super.pushAll(...items);実行後、this.#pushCount=2、さらにitems.lengthを足すので4となってしまう
  