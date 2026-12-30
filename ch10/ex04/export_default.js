export default class C{
    constructor(x){
        this.x = x;
    }
    method(){
        console.log(this.x);
    }
}

export function func(x) { return x * x; }