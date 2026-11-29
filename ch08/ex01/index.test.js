import{func1, func2, func3} from "./index.js";
import { test, expect, describe} from "vitest"

describe('func1のテスト', () =>{
  test('func1のテスト', () => {
    expect(func1(2,"ABC")).toEqual(["ABC","ABC"])
  })
  test('func2のテスト', () => {
    expect(func2(2)).toEqual(4)
    expect(func2(0)).toEqual(0)
    expect(func2(-3)).toEqual(9)
  })
  test('func3のテスト', () => {
    expect(func3().now).toEqual(new Date())//func3():オブジェクト のnowプロパティを確認する必要がある(func3は関数)
  })
})
