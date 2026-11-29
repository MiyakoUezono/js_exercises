import{sequenceToObject} from "./index.js";
import { test, expect, describe} from "vitest"

describe('関数sequenceToObjectのテスト', () =>{
    test('可変長引数を受け取った場合', () => {
    expect(sequenceToObject("b", 1, "a", 2)).toEqual({ b: 1, a: 2 })
    expect(() => sequenceToObject("b", 1, 3, 2)).toThrow("the value  is not string")
    expect(sequenceToObject("b", 1, "3", 2)).toEqual({ b: 1, 3: 2 })
    expect(() => sequenceToObject("b", 1, true, 2)).toThrow("the value  is not string")
    expect(sequenceToObject("b", 1, "true", 2)).toEqual({ b: 1, true: 2 })
    expect(() => sequenceToObject("b", 1, undefined, 2)).toThrow("the value  is not string")
    expect(sequenceToObject()).toEqual({ })
  })
  
  test('配列を受け取った場合', () => {
    const arr = ["b", 1, "a", 2];
    expect(sequenceToObject(...arr)).toEqual({ b: 1, a: 2 })
  }) 

  test('値の個数の合計が偶数でない場合', () => {
    expect(() => sequenceToObject("b", 1, "a", 2, "ABC")).toThrow("the length of values is not even")
    const arr2 = ["b", 1, "a", 2, "ABC"];
    expect(() => sequenceToObject(...arr2)).toThrow("the length of values is not even")
  }) 
})