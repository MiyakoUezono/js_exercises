export default class renamedC{
    constructor(x){
        this.x = x;
    }
    method(){
        console.log(this.x);
    }
}

export function renamedFunc(x) { return x * x; }