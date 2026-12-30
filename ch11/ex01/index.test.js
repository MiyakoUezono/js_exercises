import { TypeMap } from "./index.js"; 
import { test, expect } from "vitest"; 

class Foo {}
class Bar{}
const foo = new Foo();
const typeMap = new TypeMap();

test("プリミティブ値がキーの場合", () => {
  typeMap.set(String, "string");
  typeMap.set(Number, 123);

  typeMap.set(Foo, foo);
  expect(typeMap.get(String)).toBe("string");
  expect(typeMap.get(Number)).toBe(123);
  expect(typeMap.get(Foo)).toBe(foo);
});

test("エラーが出る場合", () => {
  expect(() => typeMap.set(Date, "not a date")).toThrow("value is not class member.");
    expect(() => typeMap.set(Bar, foo)).toThrow("value is not class member.");
  const n = 0;
  expect(() => typeMap.set(n, "not a class")).toThrow("key is not constructor.");
});