export class C{
    constructor(){
        this.n = 0;
    }
   get x(){
    return this.n++; //nの値を取得して+1する
   } 
}
