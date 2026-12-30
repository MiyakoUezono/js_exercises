// f はオブジェクトを1つ引数に取る関数
export function cache(f) {
  // キーとなるオブジェクトに到達不可能になった場合、GCの対象となるようWeakMapを使う
  const m = new WeakMap();
  function cachedSlowFn(obj){
    //objの計算結果がキャッシュに存在する場合はキャッシュを返す
    if(m.has(obj)){
      return m.get(obj);
    }
    //存在しない場合、キャッシュする
    else{
      const result = f(obj);
      m.set(obj,result);
      return result;
    }
  }
  return cachedSlowFn;
}

export function slowFn(obj) {
  // 時間のかかる処理
  let result = 1;
  for(let i = 0; i < Object.keys(obj).length; i++){
    result *= i+1;
  }
  return result;
}
