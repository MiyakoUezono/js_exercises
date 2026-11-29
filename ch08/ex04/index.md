```js
const obj = {
  om: function () {
    const nest = {
      nm: function () {
        console.log(this === obj, this === nest);　
      },
      arrow: () => {
        console.log(this === obj, this === nest); 
      },
    };
    nest.nm(); 
    nest.arrow(); 
  },
};
obj.om();
```
nest.nm()
this === obj 予想：false → false
this === nest 予想：true → true
入れ子型関数の場合、
外側(obj)のthisの値を継承しないため、this !== obj
nm()はメソッドとして呼び出されているため、関数nmを呼び出したオブジェクトnestがthisの値になり、this === nest

nest.arrow()
this === obj 予想：true → true
this === nest 予想：false → false
アロー関数の場合、
外側(obj)のthisの値を継承するため、this === obj となり、thisはnestでない