import{squared} from "./index.js";
import { test, expect, describe} from "vitest"

describe('べき乗計算する関数squaredのテスト', () =>{
  test('nが偶数の場合', () => {
    expect(squared(2,4)).toEqual(16)
    expect(squared(0,4)).toEqual(0)
    expect(squared(-2,2)).toEqual(4)
  })
  test('nが奇数の場合', () => {
    expect(squared(2,3)).toEqual(8)
    expect(squared(0,3)).toEqual(0)
    expect(squared(-3,3)).toEqual(-27)
  })
})