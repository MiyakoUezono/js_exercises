export function detectFileType(bytes){
    let input = new Uint8Array(bytes); //ArrayBufferは直接データを読めないので、1バイトずつ配列に格納
    let pdfPattern = new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d]);
    let zipPattern = new Uint8Array([0x50, 0x4b]);
    let gifPattern = new Uint8Array([0x47, 0x49, 0x46, 0x38]);
    let pngPattern = new Uint8Array([ 0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    if(input.slice(0,5).toString() ===  pdfPattern.toString()){//文字列に直して同じか判定(AIに聞いた)
        return "PDF";
    }
    if(input.slice(0,2).toString() === zipPattern.toString()){
        return "ZIP";
    }
    if(input.slice(0,4).toString() ===  gifPattern.toString()){
        return "GIF";
    }
    if(input.slice(0,8).toString() ===  pngPattern.toString()){
        return "PNG";
    }
    else return "UNKNOWN";
}


