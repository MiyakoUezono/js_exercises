let o = {
    func : () => {console.log(this === o)},
    func2 : function(){
        console.log(this === o);
    }
}

o.func();
o.func2();