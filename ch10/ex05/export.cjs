exports.c = class renamedC{
    constructor(x){
        this.x = x;
    }
    method(){
        console.log(this.x);
    }
}

exports.renamedFunc = (x) => x * x;