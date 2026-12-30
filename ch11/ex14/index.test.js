import { sortJapanese, toJapaneseDateString } from "./index.js";
import {describe, test, expect, vi, beforeEach, afterEach} from "vitest";

describe("sortJapaneseのテスト", () =>{
    test("大文字小文字が含まれる場合", () => {
        expect(sortJapanese([ "っ", "つ", "え", "ぇ", "か" ])).toEqual([ "え", "ぇ", "か", "っ", "つ" ]);
        expect(sortJapanese([ "つ", "ぉ", "っ"])).toEqual([ "ぉ", "つ", "っ" ]);
    }),
    test("濁音半濁音が含まれる場合", () =>{
        expect(sortJapanese(["づ", "つ", "は", "ば", "ぱ"])).toEqual([ "づ", "つ", "は", "ば", "ぱ" ]);
        expect(sortJapanese(["ぱ", "つ", "は", "て", "ば"])).toEqual([ "つ", "て", "ぱ", "は", "ば" ]);
    })
})

describe("toJapaneseDateStringのテスト", () =>{
    const showa = new Date(1950,11,30);
    const heisei = new Date(1997,11,30);
    const reiwa = new Date(2026,11,30);
    test("(和暦)y年m月d日で返す", () =>{
        expect(toJapaneseDateString(reiwa)).toEqual("令和8年12月30日");
        expect(toJapaneseDateString(heisei)).toEqual("平成9年12月30日");
        expect(toJapaneseDateString(showa)).toEqual("昭和25年12月30日");
    });
})