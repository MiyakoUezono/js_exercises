import { retryWithExponentialBackoff } from "./index.js";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

describe("retryWithExponentialBackoffのテスト", () => {
  
    //待ち時間後に実行されていることを確認するため、疑似タイマーを設定
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());
  
  it("リトライの末、成功する場合", () => {
    //3回目の実行でtrueを返すモック関数
    const func = vi.fn()
                .mockReturnValueOnce(false)
                .mockReturnValueOnce(false)
                .mockReturnValue(true);
    //どの引数を渡されて呼び出されたか検証するためのモック関数
    const callback = vi.fn();

    retryWithExponentialBackoff(func, 4, callback);
    //タイマー開始
    vi.advanceTimersByTime(0); 
    expect(func).toHaveBeenCalledTimes(1);
    //1秒後リトライされたか？
    vi.advanceTimersByTime(1000);
    expect(func).toHaveBeenCalledTimes(2);
    //2秒後リトライされたか？
    vi.advanceTimersByTime(2000);
    expect(func).toHaveBeenCalledTimes(3);
    //trueを引数としてcallbackが呼び出されたか？
    expect(callback).toHaveBeenCalledWith(true); 
  });

  it("maxRetry回リトライしても失敗する場合", () => {
    //4回目の実行でtrueを返す関数を疑似的に作る
    const func = vi.fn()
                .mockReturnValueOnce(false)
                .mockReturnValueOnce(false)
                .mockReturnValueOnce(false)
                .mockReturnValue(true);
    const callback = vi.fn();

    retryWithExponentialBackoff(func, 2, callback);

    vi.advanceTimersByTime(0); 
    expect(func).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(1000);
    expect(func).toHaveBeenCalledTimes(2);
    //falseを引数としてcallbackが呼び出されたか？
    vi.advanceTimersByTime(2000);
    expect(func).toHaveBeenCalledTimes(3);
    expect(callback).toHaveBeenCalledWith(false);

    //maxRetry回以上リトライされていないことの確認
    vi.advanceTimersByTime(4000);
    expect(func).toHaveBeenCalledTimes(3);
  });
})

/*
AIにきいたこと：
どの引数で関数が呼び出されたか？何回呼び出されたか？
調べるため、モック関数を使う
*/