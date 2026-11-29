export function sequenceToObject(...values){
    //引数の個数が偶数でない場合はエラー
    if(values.length % 2 !== 0 ){ 
        throw new Error(`the length of values is not even`);
    }

    let obj = {};
    //二つ飛ばしでforループを回す(values[i]がキー、values[i+1]が値)
    for(let i = 0; i < values.length; i +=2){
        //奇数番の値が string でない場合はエラー
        if(typeof(values[i]) !== 'string'){
            throw new Error(`the value  is not string`);
        }
        obj[values[i]] = values[i+1]
    }
    return obj;
}
/*
const arr = ["b", 1, "a", 2];
console.log(sequenceToObject(...arr))
*/