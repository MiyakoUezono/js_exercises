export class TypeMap {
    #obj = {};
    get(key){
        return this.#obj[key];
    }
    set(key,value){
        //keyがコンストラクタ関数(関数かつプロトタイプをもつ)でない場合はエラーを返す
        if(!(typeof key === 'function' && key.prototype !== undefined)){
            throw new Error("key is not constructor.");
        }
        //valueがkeyのメンバでない場合はエラーを返す
        if(!(Object(value) instanceof key)){
            throw new Error("value is not class member.");
       }
       this.#obj[key] = value;
       return this;
    }
}

