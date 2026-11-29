export function withResource(resource,func){
    try{
        return func(resource);
    }finally{
        resource.close(); //確実に最後に実行されるようfinally文を用いた
    }
}

