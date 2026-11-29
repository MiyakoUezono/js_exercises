export class C{
    //new C()でコンストラクタを呼び出すと、クラスCが返る
    constructor(){
        return C;
    }
    //nはクラスC自身が持つ値とするため静的フィールドとして定義
    static n = 1;

    //Cの静的フィールドとしてのCを定義
    static C = this;

    //静的メソッドとしてのmethodを定義
    static method(){
        return this.n++; //静的メソッド内のthisはクラス(C)を指す
    }
}

/*
//Cの静的メソッドmethod()はn++を返す
console.log(C.method()) //n=1を返した後n+1して実行後、Cのnの値は2。

//コンストラクタnew C()でクラスCそのものを返し、その静的メソッドmethod()を呼んでいる
console.log(new C().method()) //new C()はテストケース1つ目実行後のCを返し、さらにそのmethod()を呼び出すのでn=2を返し、n+1する

//C.CはC自身を返し、その静的メソッドとしてのmethod()を呼んでいる
console.log(C.C.method()) //テストケース2つめ終了後、Cのnの値は3。この状態のCがmethod()を呼び出すため、n=3を返し、n+1する

//(new (C.C)()).method()と解釈する。C.CはC自身を返し、そのコンストラクタが呼ばれ、またCを返す
console.log(new C.C().method())

//(new C()).C.method()と解釈する。 new C()がCを返し、C.CはC自身を返し、その静的メソッドmethod()を呼び出す
console.log(new C().C.method())

//new ((new C()).C)().method()と解釈する。new C()がCを返し、C.CはC自身を返し、new C()がCを返し、その静的メソッドmethod()を呼び出す
console.log(new new C().C().method())



AIに聞いたこと
class C {
  n = 1; 
}
とすると、new するたびに各インスタンスにnが作られ、毎度nの値が初期化(1)されてしまう。
*/