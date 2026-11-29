import { Warrior_c, MagicWarrior_c, Warrior_p, MagicWarrior_p } from "./index.js"; 
import { test, expect } from "vitest"; 

test("classを使った場合", () => {
  const w = new Warrior_c(10)
  expect(w.attack()).toBe(20);
  const w2 = new MagicWarrior_c(10,100)
  expect(w2.attack()).toBe(120);

  const w3 = new Warrior_c(-10)
  expect(w3.attack()).toBe(-20);
  const w4 = new MagicWarrior_c(-10,100)
  expect(w4.attack()).toBe(80);
});

test("prototypeを使った場合", () => {
  const w5 = new Warrior_p(10)
  expect(w5.attack()).toBe(20);
  const w6 = new MagicWarrior_p(10,100)
  expect(w6.attack()).toBe(120);

  const w7 = new Warrior_p(-10)
  expect(w7.attack()).toBe(-20);
  const w8 = new MagicWarrior_p(-10,100)
  expect(w8.attack()).toBe(80);
});