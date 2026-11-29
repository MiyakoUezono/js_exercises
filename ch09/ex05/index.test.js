import { instanceOf } from "./index.js"; 
import { test, expect } from "vitest"; 

class C_parent{ constructor(){} }
class C_child extends C_parent{ constructor(){ super() } }
class C_grandchild extends C_child{ constructor(){ super() } }
class C{ constructor(){} }


test("多段に継承したclassのインスタンスと基底クラスのコンストラクタを入力する場合", () => {
    const c_child = new C_child();
    const c_grandchild = new C_grandchild();
    const c = new C();
    expect(instanceOf(c_child,C_parent)).toBe(c_child instanceof C_parent);
    expect(instanceOf(c_grandchild,C_child)).toBe(c_grandchild instanceof C_child);
    expect(instanceOf(c_grandchild,C_parent)).toBe(c_grandchild instanceof C_parent);
    expect(instanceOf(c_child,C_child)).toBe(c_child instanceof C_child);
});

test("継承関係にないインスタンスとクラスのコンストラクタを入力する場合", () => {
    const c = new C();
    expect(instanceOf(c,C_parent)).toBe(c instanceof C_parent);
    expect(instanceOf(c,C_child)).toBe(c　instanceof C_child);
});

test("オブジェクトのインスタンスであることの確認", () => {
    const c = new C();
    expect(instanceOf(c,Object)).toBe(c instanceof Object);
});
