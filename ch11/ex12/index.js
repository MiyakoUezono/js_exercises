import { statSync } from 'node:fs';

//ファイルのサイズが許容サイズをオーバーしている場合に投げるエラー
class SizeError extends Error{
    constructor(file,size,maxSize){
        super(`ファイルサイズが上限を超えています: ${file}(${size} バイト / 上限 ${maxSize} バイト)`);
        this.file = file;
        this.size = size;
        this.maxSize = maxSize
    }
    get name() { return "SizeError"; }
}

const file = "C:/Users/r00528099/study-js-exercises-public-main/exercises/ch11/ex03/index.test.js"

function sizeCheck(file){
    const size =  statSync(file).size;
    if(size > 2000){
        throw new SizeError(file, size, 2000);
    }
    return size;
}

sizeCheck(file);

/*
ファイルのサイズ取得方法はAIに聞いた
node:fs Nodeに入っているファイル操作用モジュール
statSync()　ファイルやディレクトリの情報を同期的(処理が終わるまで次に進まない)に取得する関数
.size fs.Statsクラスのプロパティ。statSync()はこのクラスのオブジェクトを返す
*/