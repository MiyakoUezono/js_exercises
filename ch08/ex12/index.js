export const f = (str) => {
    try{
        return new Function("$1","$2","$3","$4","$5","$6","$7","$8","$9","$10",`return ${str}`)
    }
    catch{
        return new Function("$1","$2","$3","$4","$5","$6","$7","$8","$9","$10", str)
    }
}


/*
下記では、strが文の場合、return文の中に文が書かれてしまい、エラーとなる
export const f = new Function("str",'return new Function("$1","$2","$3","$4","$5","$6","$7","$8","$9","$10",`return ${str}`)')
下記では、strが式の場合、return文がないため値を返さない
export const f = new Function("str",'return new Function("$1","$2","$3","$4","$5","$6","$7","$8","$9","$10",str)')
そこで対処法をAIに聞いたところ、tryで式として試し、エラーの場合はcatchで文として扱うようにした
*/