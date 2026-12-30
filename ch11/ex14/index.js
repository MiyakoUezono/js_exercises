//日本語文字列の配列を受け取り、文字列中の大文字・小文字("つ"と"っ"等)、濁点・半濁点("は"と"ば"と"ば"等)の違いを無視してソートする 
export function sortJapanese(s){
    //比較器を作成
    let collator = new Intl.Collator("ja-JP",{sensitivity:"base"}).compare;
    //collatorで比較並べ替えした結果を返す
    return s.sort(collator);
}

//`Date` オブジェクトを受け取り、`令和6年4月2日` のように `(和暦)y年m月d日` のフォーマットで日付の文字列を返す 
export function toJapaneseDateString(d){
    let opts = { month:"long", year:"numeric", era:"long", day:"numeric"}
    return Intl.DateTimeFormat("ja-JP-u-ca-japanese",opts).format(d);
}
