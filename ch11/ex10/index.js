//特定の年と月(1-12)を数値の引数で受け取り、その月の日数を返す関数
export function monthDays(year, month){
    return new Date(year, month, 0).getDate();
}
/*
Dateクラスでは、月が0始まり。
new Date(year,month,0) = year年month+1月の0日目の日にち = year年month月末日の日にち
*/

//期間の開始日と終了日を'YYYY-MM-DD'形式の日付で二つ引数で受け取り、その期間(開始日と終了日を含む)の土日以外の日数を返す関数
export function weekDays(s,e){
    const start = new Date(s);
    const end = new Date(e);
    let weekend = 0;
    let totalDays;
    //result = end.getDate() -start.getDate() + 1; このように書くと、月を跨げない
    totalDays = Math.round((end.getTime() - start.getTime()) / (24*60*60*1000)) + 1;//ミリ秒で差を求めて日に直す
    weekend += Math.floor(totalDays / 7) * 2; //期間日数を週に直す。週数だけ土日の2日をカウント。
    for(let i = 0; i < totalDays % 7; i++){
        const day = (start.getUTCDay() + i) % 7
        //7で割った余りの日数は、1日ずつ、土日か否か判定
        if( day === 0 || day === 6){
            weekend++;
        }
    }
    totalDays -= weekend;
    return totalDays;
}

//'YYYY-MM-DD'形式の日付とロケールを引数で受け取り、その日の曜日をロケールの形式の文字列で返す関数
export function days(d, locale){
    const day = new Date(d);
    return day.toLocaleDateString(locale,{ weekday: "long", timeZone: "UTC" })
}

//ローカルのタイムゾーンにおいて先月 1 日 0 時 0 分 0 秒の Date オブジェクトを返す関数
export function lastMonth(){
    const date = new Date();
    date.setDate(0); //先月の末日
    date.setDate(1); //先月の1日に上書き
    date.setHours(0,0,0,0); //0 時 0 分 0 秒
    return date;
}

console.log(lastMonth().toLocaleString());

/*
new Date('2026-12-07') はUTCの0時だが、
getDay() や toLocaleDateString はローカル時刻で曜日を判定する
そのため、アメリカなどで実行すると前日の曜日になるためtimeZone: "UTC"を指定しておく
*/