export function stringifyJSON(json) {
  let result = '';
  if (json === null) {
    result += 'null';
    return result;
  }
  if(typeof json === "string") {
    //エスケープしないものを修正
    let body = json.replace(/\\/g, '\\\\');
    body = body.replace(/"/g, '\\"');
    body = body.replace(/\n/g, '\\n');         
    body = body.replace(/\t/g, '\\t');
    body = body.replace(/\r/g, '\\r');
    body =  body.replace(/\f/g, '\\f');
    body = body.replace(/[\b]/g, '\\b');
    body = body.replace(/[\u0000-\u001F]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));//.charCodeAt(0)文字の番号を取得,.toString(16)16進数に変換,.padStart(4, '0')4桁に揃える
    body = body.replace(/[\uD800-\uDFFF]/gu, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));//文字列をコードポイント単位で扱う

    result += ('"' + body + '"'); 
    return result;
  }
  else if(typeof json === "number") {
    result += json; 
    return result;
  }
  else if(typeof json === "boolean") {
    result += json;
    return result;
  }
  //throw new Error("Not implemented yet");
  else if(Array.isArray(json)){
    result += '[';
    for(const p of json){
      result += ( stringifyJSON(p) + ',' );
    }
    //,で終わっている場合は,を取り除く(書き方はAIに聞いた)
    if (result.endsWith(',')) {
      result = result.slice(0, -1);
    }
    result += ']';
    return result;
  }else{
    result += '{';
    for(const [k,v] of Object.entries(json)){
      result += ( stringifyJSON(k) + ':' + stringifyJSON(v) + ',' );
    }
    //,で終わっている場合は,を取り除く(書き方はAIに聞いた)
    if (result.endsWith(',')) {
      result = result.slice(0, -1);
    }
    result += '}';
    return result;
  }
}

//AIに相談し、オブジェクト、配列の中身は再帰を使って書く方針とした