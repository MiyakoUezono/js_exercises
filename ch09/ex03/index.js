export class PositiveNumber2 {
  #x; //#xというプライベートフィールドを定義、(コンストラクタ内でなく)クラス本体で直接宣言
  constructor(x) {
    if(x <= 0) {
      throw new Error("require : x > 0");
    }
    this.#x = x;
  }


  getX() { 
    return this.#x; //get,setのみプライベートフィールド#xにアクセスできる
  }

  setX(x) {
    if(x <= 0) {
      throw new Error("require : x > 0");
    }
    this.#x = x; //get,setのみプライベートフィールド#xにアクセスできる
  }
}

