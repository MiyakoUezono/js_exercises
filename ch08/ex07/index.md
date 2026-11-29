https://www.ricoh.co.jp を開き、ロードされている js ファイル中で名前空間としての関数の即時実行関数式を使っている js ファイルを 1 つ以上見つけて URL を記載しなさい。

https://www.ricoh.co.jp/-/Media/Ricoh/Common/cmn_g_header_footer/js/template.js

```js
((win, doc) => {
var template = document.createElement("script");
template.src = "/-/Media/Ricoh/Common/cmn_g_header_footer/js/templateBase";
template.type = "module";
document.body.appendChild(template);
})(window, document);
```
アロー関数を定義し、すぐに呼び出し(window, document)


https://analytics.ahrefs.com/analytics.js

```js
!(function() {
    //中略
}
)();
```
functionを定義し、すぐに呼び出し()