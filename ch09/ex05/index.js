export function instanceOf(object, constructor){
    if(constructor.prototype.isPrototypeOf(object)){ //objectがconstractorのメンバーであるか？＝objectがconstructor.prototypeを継承しているか？
        return true;
    }
    return false;
}
