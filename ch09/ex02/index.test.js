import { C } from "./index.js"; 
import { test, expect } from "vitest"; 

test("ゲッターメソッドのテスト", () => {
  const c = new C();
  expect(c.x).toBe(0);
  expect(c.x).toBe(1);
  expect(c.x).toBe(2);
});
