//リスコフの置換原則に違反したコード
class C_parent{
    func(x){
        return x;
    }
}

class C_child extends C_parent{
    func(x){ //親クラスでは通常に動作するfuncが、子クラスではエラーになる
        throw new Error("Error");
    }
}