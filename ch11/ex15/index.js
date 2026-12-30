export function modifyUrl(o){
    let url = new URL(o.base);
    //引数のオブジェクトに'path'プロパティがある場合は追加
    if(Object.hasOwn(o, 'path')){
        url.pathname = o.path;
    }
    //引数のオブジェクトに'addQuery'プロパティがある場合は追加
    if(Object.hasOwn(o, 'addQuery')){
        for(const [key,value] of o.addQuery){
            url.searchParams.append(key,value);
        }
    }
    return url.href;
}