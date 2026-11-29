export function addMyCall(f){
    //関数オブジェクトfにcall相当の動きをするmyCallプロパティを追加
    f.myCall = function(obj,...x){
        let g = f.bind(obj); //objにfをバインド
        return g(...x); //obj.f(...x)が呼び出される
    }
}

/*
call()メソッド(関数オブジェクトのメソッド)
f.call(obj,...x) 関数f()をオブジェクトobjのメソッドとして呼び出すことができる
第二引数以降はfの引数として渡される
*/

