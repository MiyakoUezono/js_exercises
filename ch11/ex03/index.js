export function littleToBig(bytes){
    const result = new Uint32Array(bytes.length);
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const output = new DataView(result.buffer);

    for(let i = 0; i < bytes.length; i ++){
        const value = view.getUint32(i * 4, true); // i*4番目から4バイトをリトルで読む
        output.setUint32(i * 4, value, false); //ビッグで書き込む
    }
    return result;
}

export function bigToLittle(bytes){
    const result = new Uint32Array(bytes.length);
    const input = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const output = new DataView(result.buffer);

    for(let i = 0; i < bytes.length; i ++){
        const value = input.getUint32(i * 4, false); // i*4番目から4バイトをビッグで読む
        output.setUint32(i * 4, value, true); //リトルで書き込む
    }
    return result;
}

let bytes = new Uint32Array([1,2,3,4]);
console.log(littleToBig(bytes));
console.log(bigToLittle(bytes));


/*
インプットは32ビット(=4バイト)整数配列なので、
DataView:ArrayBuffer内のデータをエンディアンを指定して読み書きするための組み込みビュー
getUnit32:ArrayBufferの指定したバイトオフセット(先頭から〇バイト目)から符号なし整数を読み取る
*/