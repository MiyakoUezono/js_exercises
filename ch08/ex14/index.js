//1. 残余パラメータとして任意の数の関数を受け取り、いずれかの関数が true を返せば true を返す新たな関数を返す`any` 関数
export function any(...funcs){
    //anyは関数を返す
    return function(...args){
        for(let func of funcs){
            let result = func.call(this,...args) //funcを呼び出し、戻り値をresultとする
            if(result){
                return true;
            }
        }
        return false;
    }
}


//2.  引数として 2 つの関数を受け取り、1 つ目の関数で発生した例外を 2 つ目の関数の引数として処理し結果を返す新たな関数を返す`catching` 関数
export function catching(func1,func2){
    return function(...args){
        try{
            return func1.call(this,...args)
        }
        catch(e){
            return func2.call(this,e)//1つ目の関数で発生した例外をeとして2つ目の関数の引数とする
        }
    }
}
