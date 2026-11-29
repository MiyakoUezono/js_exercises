/*classを使った記法 */
export class Warrior_c{
    constructor(atk){
        this.atk = atk;
    }
    attack(){
        return this.atk*2;
    }
}

export class MagicWarrior_c extends Warrior_c{
    constructor(atk,mgc){
        super(atk); //親クラスのコンストラクタを呼び出す
        this.mgc = mgc;
    }
    attack(){
        return super.attack() + this.mgc;
    }
}

/*prototypeを使った記法 */
//親クラス用のコンストラクタ
export function Warrior_p(atk){
    this.atk = atk;
}

//全Warrior_pオブジェクトが継承するプロトタイプを定義
Warrior_p.prototype = {
    constractor:Warrior_p,
    attack:function(){
        return this.atk*2;
    }
}

//サブクラスMagicWarrior_p用のコンストラクタ
export function MagicWarrior_p(atk,mgc){
    Warrior_p.call(this,atk); //親クラスのコンストラクタをnew MagicWarrior_p()で作られたインスタンスのメソッドであるかのように呼び出す
    this.mgc = mgc;
}

//MagicWarrior_pのプロトタイプがWarrior_pのプロトタイプを継承するようにする
MagicWarrior_p.prototype = Object.create(Warrior_p.prototype);
//コンストラクタを定義
MagicWarrior_p.prototype.constructor = MagicWarrior_p;
//attackは上書き
MagicWarrior_p.prototype.attack = function(){
        return Warrior_p.prototype.attack.call(this) + this.mgc; //親クラスのattackメソッドをnew MagicWarrior_p()で作られたインスタンスのメソッドであるかのように実行する
    }
