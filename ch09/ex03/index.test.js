import { PositiveNumber2 } from "./index.js"; 
import { test, expect } from "vitest"; 

test("外部からxが書き換え不可", () => {
  const c = new PositiveNumber2(3)
  expect(c.getX()).toBe(3);
  c.x = -3
  expect(c.getX()).toBe(3);
  c.x = 5
  expect(c.getX()).toBe(3);
});

test("セッターでのみ書き換え可能", () => {
  const d = new PositiveNumber2(5)
  expect(d.getX()).toBe(5);
  d.setX(10)
  expect(d.getX()).toBe(10);
});