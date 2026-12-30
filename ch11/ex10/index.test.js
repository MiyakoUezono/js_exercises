import { weekDays, monthDays, days, lastMonth } from "./index.js";
import {describe, test, expect, vi, beforeEach, afterEach} from "vitest";

describe("monthDaysのテスト", () =>{
    test.each([
        ['30日までの月', 2026, 11, 30],
        ['31日までの月', 2026, 12, 31],
        ['閏年でない2月', 2027, 2, 28],
        ['閏年の2月', 2028, 2, 29]
    ])('%s', (_name, year, month, expected) => {
        expect(monthDays(year,month)).toEqual(expected);
    });
})

describe("weekDaysのテスト", () =>{
    test.each([
        ['土日を挟まない期間', '2026-12-07', '2026-12-08', 2],
        ['土日のみ', '2026-12-05', '2026-12-06', 0],
        ['土日を挟む', '2026-12-02', '2026-12-11', 8],
        ['年を跨ぐ','2026-12-25', '2027-01-04', 7],
        ['月を跨ぐ', '2026-10-25', '2026-11-04', 8]
    ])('%s', (_name, s, e, expected) => {
        expect(weekDays(s,e)).toEqual(expected);
    });
});

describe("daysのテスト", () =>{
    test.each([
        ['日本語', '2026-12-07', 'ja-JP', "月曜日"],
        ['中国語', '2026-12-07', 'zh-CN', "星期一"],
        ['英語', '2026-12-07', 'en-US', "Monday"],
        ['ドイツ語', '2026-12-07', 'de-DE', "Montag"],
        ['日本語', '2027-01-08', 'ja-JP', "金曜日"]
    ])('%s',(_name, d, locale, expected) => {
        expect(days(d,locale)).toEqual(expected);
    });
});

describe("lastMonthのテスト", () =>{
    //各テスト直前に疑似的な時計を設定
    beforeEach(() => {
        vi.useFakeTimers();
    });
    //各テスト直後に時計をもとに戻す
    afterEach(() => {
        vi.useRealTimers();
    });
    test.each([
        ['月の途中', new Date(2026, 11, 15), new Date(2026, 10, 1, 0, 0, 0, 0)],
        ['年を跨ぐ', new Date(2027, 0, 15), new Date(2026, 11, 1, 0, 0, 0, 0)],
        ['月初', new Date(2026, 11, 1, 0, 0, 0, 0), new Date(2026, 10, 1, 0, 0, 0, 0)],
        ['月末', new Date(2026, 11, 30, 23, 59, 59, 999), new Date(2026, 10, 1, 0, 0, 0, 0)],
    ])('%s',(_name, now, expected) => {
        vi.setSystemTime(now); //現在日時を疑似的に固定してテスト
        expect(lastMonth()).toEqual(expected);
    });
});

/*
lastMonthのテスト方法はAIに聞いた
*/
