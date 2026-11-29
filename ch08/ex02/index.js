export function squared(x,n){
    let result = x;
    if(n % 2 === 0){ //nが偶数の場合
        for(let i = 0; i<n/2; i++){
            result *= result; //n/2回、二乗し続ける
        }
    return result;
    }else{ //nが奇数の場合
        for(let i = 0; i<(n-1)/2; i++){
            result *= result;
        }
    return result*x;
    }
}

