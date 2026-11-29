import { TypedMap } from "./index.js"; 
import { test, expect } from "vitest"; 


test("指定した型と一致するケース", () => {
    const c = new TypedMap("string","number",[["a",10]])
    expect(c.get("a")).toBe(10);
    c.set("b",20)
    expect(c.get("b")).toBe(20);
    const c2 = new TypedMap("number","number",[[123,10]])
    expect(c2.get(123)).toBe(10);
    c2.set(456,20)
    expect(c2.get(456)).toBe(20);
});

test("指定した型と一致しないケース", () => {
    expect(() => new TypedMap("string", "number", [["a", "10"]])).toThrow(TypeError);
    expect(() => new TypedMap("string", "number", [[123, 10]])).toThrow(TypeError);
    const c = new TypedMap("string","number",[["a",10]]);
    expect(() => c.set("b","20")).toThrow(TypeError);
    expect(() => c.set(123,20)).toThrow(TypeError);
});