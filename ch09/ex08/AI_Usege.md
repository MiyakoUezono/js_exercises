// 目覚まし時計の状態(AlermClockで状態をセットするのに使う)
export const State = Object.freeze({
  NORMAL: new NORMAL(), // 通常
  ALARM_SET: new ALARM_SET(), // アラームセット中
  ALARM_SOUNDING: new ALARM_SOUNDING(), // アラーム鳴動中
  SNOOZING: new SNOOZING(), // スヌーズ中
});
→各状態クラスの定義後に定義する必要がある。

//各状態が扱わないアクションはでフォルトで何もしない
export class AlarmState {
  setAlarm(clock)           { return Action.NONE; }
  cancelAlarm(clock)        { return Action.NONE; }
  reachedToAlarmTime(clock) { return Action.NONE; }
  snooze(clock)             { return Action.NONE; }
  elapseSnoozeTime(clock)   { return Action.NONE; }
}


// イベント時に発生するアクション
export const Action = Object.freeze({
  NONE: Symbol("none"), // 何もしない
  SOUND_ALARM: Symbol("soundAlarm"), // アラームを鳴らす
  STOP_ALARM: Symbol("stopAlarm"), // アラームを止める
});

// 補足:
// JavaScript では 列挙型を上記のように記述するが
// TypeScript では 列挙型を `type Action = "none" | "soundAlarm" | "stopAlarm";` のように代数的データ型を使って記述するのが一般的


// 通常状態(状態遷移とともに行われるアクションのメソッドだけAlarmStateのメソッドをオーバーライド)
export class NORMAL extends AlarmState{
  setAlarm(clock) {
    clock.setState(new ALARM_SET());
    return Action.NONE;
  }
}

// アラームセット中
export class ALARM_SET extends AlarmState{
  cancelAlarm(clock) {
    clock.setState(new NORMAL());
    return Action.NONE;
  }
  reachedToAlarmTime(clock) {
    clock.setState(new ALARM_SOUNDING());
    return Action.SOUND_ALARM;
  }
}

// アラーム鳴動中
export class ALARM_SOUNDING extends AlarmState{
  cancelAlarm(clock) {
    clock.setState(new NORMAL());
    return Action.STOP_ALARM;
  }
  snooze(clock) {
    clock.setState(new SNOOZING());
    return Action.STOP_ALARM;
  }
}

// スヌーズ中
export class SNOOZING extends AlarmState{
  elapseSnoozeTime(clock) {
    clock.setState(new ALARM_SOUNDING());
    return Action.SOUND_ALARM;
  }
  cancelAlarm(clock) {
    clock.setState(new NORMAL());
    return Action.NONE;
  }
}


// 目覚まし時計クラス
export class AlarmClock {
  #state; // private な属性
 //デフォルトの状態はNOMAL
  constructor() {
    this.#state = new NORMAL();
  }
  //ステータスを設定
  setState(state){
    this.#state = State[state];
  }

  getState(){
    return this.#state
  }
  //各状態のクラスのアクション(setAlarmなど)に委譲
  setAlarm(){
    return this.#state.setAlarm(this);
  }

  cancelAlarm() {
    return this.#state.cancelAlarm(this);
  }

  reachedToAlarmTime(){
    return this.#state.reachedToAlarmTime(this);
  }

  snooze(){
    return this.#state.snooze(this);
  }

  elapseSnoozeTime(){
    return this.#state.elapseSnoozeTime(this);
  }

}