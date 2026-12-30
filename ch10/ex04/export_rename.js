export class C{
    constructor(x){
        this.x = x;
    }
    method(){
        console.log(this.x);
    }
}

export function func(x) { return 2*x; }