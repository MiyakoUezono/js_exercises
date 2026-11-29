import { any, catching } from "./index.js";
import { it, expect, describe} from "vitest"

describe("any", () => {
  it("引数が1つの関数たちを受け取る場合", () => {
    const isNonZero = any(
    (n) => n > 0,
     (n) => n < 0
    );
    expect(isNonZero(0)).toBe(false);
    expect(isNonZero(42)).toBe(true);
    expect(isNonZero(-0.5)).toBe(true);
  });
  it("引数が複数の関数たちを受け取る場合", () => {
    const isPositive = any(
    (n,m) => n+m > 0,
     (n,m,l) => n*m*l > 0
    );
    expect(isPositive(1,2,-3)).toBe(true);//1つ目の関数にとっては引数が多すぎるが、多い分は無視される
    expect(isPositive(1,-2,3)).toBe(false); 
  });
  it("引数がない場合", () => {
    expect(any()(1)).toBe(false); 
  });

  it("catching", () => {
    const safeJsonParse = catching(JSON.parse, (e) => {
        return { error: e.toString() };
    });
    expect(safeJsonParse('{"a": 1}')).toEqual({a: 1});
    expect(safeJsonParse("{Invalid Json}")).toEqual({error: "SyntaxError: Expected property name or '}' in JSON at position 1 (line 1 column 2)"});
  });
})