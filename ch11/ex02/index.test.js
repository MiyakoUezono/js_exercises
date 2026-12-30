import { cache, slowFn } from "./index.js"; 
import { test, expect, vi } from "vitest"; 


test("同じ引数が繰り返し呼び出された場合", () => {
  const obj = {a:1, b:2, c:3}
  const obj2 = {x:1, y:2}
  const slowFnCount = vi.fn(slowFn); //slowFnが呼ばれた回数を記録する
  const cachedSlowFn = cache(slowFnCount);

  expect(cachedSlowFn(obj)).toBe(6);
  expect(slowFnCount).toHaveBeenCalledTimes(1);

  expect(cachedSlowFn(obj)).toBe(6);
  expect(slowFnCount).toHaveBeenCalledTimes(1); //二回目はキャッシュから返すためcacheは呼び出されない

  expect(cachedSlowFn(obj2)).toBe(2);
  expect(slowFnCount).toHaveBeenCalledTimes(2);
  

});

/*
関数の呼び出し回数を記録する方法（AIに聞いた）
vi Vitestのユーティリティ群
vi.fn()　vitestのモック関数（呼ばれ方を記録する関数）を作るメソッド
vi.fn(slowFn) 呼ぶとslowFrowを実行して同じ値を返し、呼び出しを記録する
*/