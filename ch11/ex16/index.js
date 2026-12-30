export function  retryWithExponentialBackoff(func, maxRetry, callback){
    //再帰関数を使う
    function execution(count){
        if(func()){
            callback(true); 
        }else if(count < maxRetry){
            //待ち時間後に自らを呼び出してリトライ
            setTimeout(() => execution(count+1), 1000 * 2 ** count)
        }else{
            callback(false);
        }
    }
    setTimeout(() => execution(0), 0);//funcの呼び出しが非同期で呼ばれるようにするため
}
/*修正前
export function  retryWithExponentialBackoff(func, maxRetry, callback){
    let count = 0;
    while(count < maxRetry){
        setTimeout(() => {
            if(func()){
                return callback(true); //setTimeoutの引数のアロー関数から抜けるだけであり、外の関数は抜けない
            }
        }, 1000 * 2 ** count)
        count ++;
    }
    return callback(false);
}
*/
