import { littleToBig, bigToLittle } from "./index.js"; 
import { test, expect, describe, afterEach, vi } from "vitest"; 

//afterEachテストが1つ終わるごとに、引数の関数を実行する(テストが失敗しても実行)
afterEach(() => {
  vi.restoreAllMocks(); //vi.spyOn で監視に置き換えたメソッドを、元に戻す
});

describe("littleToBigのテスト", () =>{
    test("戻り値が正しい", () => {
    let bytes = new Uint32Array([0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x08]);
    let output = new Uint32Array([0x01000000, 0x02000000, 0x03000000, 0x04000000,0x05000000, 0x06000000, 0x07000000, 0x08000000,]);
    expect(littleToBig(bytes)).toEqual(output);
    })
    test("リトルエンディアンで読み、ビッグエンディアンで書く", () => {
    let bytes = new Uint32Array([0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x08]);
    const get = vi.spyOn(DataView.prototype, "getUint32");//DataView.prototype:監視対象のメソッドを持つオブジェクト,getUint32:監視対象のメソッド
    const set = vi.spyOn(DataView.prototype, "setUint32");

    littleToBig(bytes); //テスト対象を実行。この時の呼び出しがget,setに記録される 

    expect(get).toHaveBeenCalled(); //getが呼ばれたことを確認
    expect(set).toHaveBeenCalled(); //setが呼ばれたことを確認
    
    expect(get.mock.calls.every((args) => args[1] === true)).toBe(true);
    //get.mock.calls:getUint32の呼び出しごとの引数一覧(args[0]オフセット,arg[1]T/F(リトルかビッグか))
    //every 全て条件を満たす場合true
    expect(set.mock.calls.every((args) => !args[2])).toBe(true);
    //set.mock.calls:setUint32の呼び出しごとの引数一覧(args[0]オフセット,arg[1]値,arg[2]T/F(リトルかビッグか))
    //every 全て条件を満たす場合true
  });
})
describe("bigToLittleのテスト", () =>{
    test("戻り値が正しい", () => {
    let bytes = new Uint32Array([0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x08]);
    let output = new Uint32Array([0x01000000, 0x02000000, 0x03000000, 0x04000000, 0x05000000, 0x06000000, 0x07000000, 0x08000000]);
    expect(bigToLittle(bytes)).toEqual(output);
    })
    test("ビッグエンディアンで読み、リトルエンディアンで書く", () => {
    let bytes = new Uint32Array([0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x08]);
    const get = vi.spyOn(DataView.prototype, "getUint32");
    const set = vi.spyOn(DataView.prototype, "setUint32");

    bigToLittle(bytes); 

    expect(get).toHaveBeenCalled();
    expect(set).toHaveBeenCalled();
    expect(get.mock.calls.every((args) => !args[1])).toBe(true);
    expect(set.mock.calls.every((args) => args[2] === true)).toBe(true);
  });
})


/*
読み書きの際のエンディアンを確かめる方法をAIに聞いて実装した
*/