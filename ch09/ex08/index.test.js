import { State, AlarmState, Action, NORMAL, ALARM_SET, ALARM_SOUNDING, SNOOZING, AlarmClock } from "./index.js";
import { describe, it, expect } from "vitest"

describe("目覚まし時計の状態遷移モデルのテスト", () => {
  it("[*] --> 通常", () => {
    const clock = new AlarmClock();
    expect(clock.getState()).toBe("NORMAL");
  });
  it("通常 --> アラームセット中: アラーム設定", () => {
    const clock = new AlarmClock();
    expect(clock.setAlarm()).toBe(Action.NONE);
    expect(clock.getState()).toBe("ALARM_SET");
  });
  it("アラームセット中 --> 通常: アラーム解除", () => {
    const clock = new AlarmClock();
    clock.setState("ALARM_SET")
    expect(clock.cancelAlarm()).toBe(Action.NONE);
    expect(clock.getState()).toBe("NORMAL");
  });
  it("アラームセット中 --> アラーム鳴動中: アラーム設定時刻到達", () => {
    const clock = new AlarmClock();
    clock.setState("ALARM_SET")
    expect(clock.reachedToAlarmTime()).toBe(Action.SOUND_ALARM);
    expect(clock.getState()).toBe("ALARM_SOUNDING");
  });
  it("アラーム鳴動中 --> 通常: アラーム解除", () => {
    const clock = new AlarmClock();
    clock.setState("ALARM_SOUNDING")
    expect(clock.cancelAlarm()).toBe(Action.STOP_ALARM);
    expect(clock.getState()).toBe("NORMAL");
  });
  it("アラーム鳴動中 --> スヌーズ中: スヌーズ", () => {
    const clock = new AlarmClock();
    clock.setState("ALARM_SOUNDING")
    expect(clock.snooze()).toBe(Action.STOP_ALARM);
    expect(clock.getState()).toBe("SNOOZING");
  });
  it("スヌーズ中 --> アラーム鳴動中: スヌーズ設定時間経過", () => {
    const clock = new AlarmClock();
    clock.setState("SNOOZING")
    expect(clock.elapseSnoozeTime()).toBe(Action.SOUND_ALARM);
    expect(clock.getState()).toBe("ALARM_SOUNDING");
  });
  it("スヌーズ中 --> 通常: アラーム解除", () => {
    const clock = new AlarmClock();
    clock.setState("SNOOZING")
    expect(clock.cancelAlarm()).toBe(Action.NONE);
    expect(clock.getState()).toBe("NORMAL");
  });
});