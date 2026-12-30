exports.c = class C{
    constructor(x){
        this.x = x;
    }
    method(){
        console.log(this.x);
    }
}

exports.func = (x) => x * x;