
## noneでバインドした場合

・p276と変わらない結果となった

```js
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ([
/* 0 */,
/* 1 */
/***/ ((__unused_webpack_module, exports) => {

const sum = ( x, y ) => x + y;
const square = x => x * x;

exports.mean = data => data.reduce(sum)/data.length;
exports.stddev = function(d) {
    let m = exports.mean(d);
    return Math.sqrt(d.map(x => x - m).map(square).reduce(sum)/(d.length-1));
}

/***/ }),
/* 2 */
/***/ ((module) => {

class AbstractSet {
    has(x) {
        throw new Error("Abstract method");
    }
}

class NoSet extends AbstractSet {
    constructor(set) {
        super();
        this.set = set;
    }
    has(x){ return !this.set.has(x); }
    toString(){ return `{ x| x ∉ ${this.set.toString()} }`; }
}

class RangeSet extends AbstractSet {
    constructor(from,to){
        super();
        this.from = from;
        this.to = to;
    }
    has(x){ return x >= this.from && x <= this.to; }
    toString(){ return `{ x| ${this.from} ≤ x ≤ ${this.to} }`; }
}

class AbstractEnumerableSet extends AbstractSet {
    get size(){ throw new Error("Abstract method"); }
    [Symbol.iterator]() { throw new Error("Abstract method"); }

    isEmpty() { return this.size === 0; }
    toString() { return `{ ${Array.from(this).join(", ")} }`; }
    equals(set){
        if(!(set instanceof AbstractEnumerableSet)) return false;
        if(this.size !== set.size) return false;
        for(let element of this){
            if(!set.has(element)) return false;
        }
        return true;
    }
}

class SingletonSet extends AbstractSet {
    constructor(member){
        super();
        this.member = member;
    }
    has(x) { return x === this.member; }
    get size() { return 1; }
    *[Symbol.iterator]() { yield this.member; } 
}

class AbstractWritableSet extends AbstractSet {
    insert(x) { throw new Error("Abstract method"); }
    remove(x) { throw new Error("Abstract method"); }
    add(set) {
        for(let element of set){
            this.insert(element);
        }
    }
    substruct(set) {
        for(let element of set){
            this.remove(element);
        }
    }
    intersect(set) {
       for(let element of this){
            if(!set.has(element)){
                this.remove(element);
            }
        } 
    }
}

module.exports = class BitSet extends AbstractSet {
    constructor(max){
        super();
        this.max = max;
        this.n = 0;
        this.numBytes = Math.floor(max / 8) + 1;
        this.data = new Uint8Array(this.numBytes);
    }

    _valid(x) { return Number.isInteger(x) && x >= 0 && x < this.max; }
    _has(byte, bit) { return (this.data[byte] & BitSet.bits[bit]) !== 0; }

    has(x) {
        if(this._valid(x)) {
            let byte = Math.floor(max / 8);
            let bit = byte % 8;
            return this._has(byte, bit);
        } else {
            return false;
        }
    }
    insert(x) {
        if (this._valid(x)) {
            let byte = Math.floor(max / 8);
            let bit = byte % 8;
            if(!this._has(byte,bit)) {
                this.data[byte] |= BitSet.bits[bit];
                this.n++;
            } else {
                throw new TypeError("Invalid set element: " +x );
            }
        }
    }
    remove(x) {
        if (this._valid(x)) {
            let byte = Math.floor(max / 8);
            let bit = byte % 8; 
            if(this._has(byte,bit)) {
                this.data[byte] &= BitSet.masks[bit];
                this.n--;
            } else {
                throw new TypeError("Invalid set element: " +x );
            }
        }
    }
    get size() { return this.n; }
    *[Symbol.iterator]() {
        for(let i = 0; i <= this.max; i++){
            if(this.has(i)){
                yield i;
            }
        }
    } 
}


/***/ })
/******/ 	]);
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
let __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
const stats = __webpack_require__(1);
const BitSet = (__webpack_require__(2).BitSet);

let s = new BitSet(100);
s.insert(10);
s.insert(20);
s.insert(30);
let average = stats.mean([...s]);

console.log(average);
})();

/******/ })()
;
```

## developemntでバインドした場合

・各モジュールがeval()に包まれる（ビルド速度を上げるためだそう。）
・sourceURL=webpack://preset-js/./ch10/ex01/sets.cjs　が末尾についている（デバッグ時に元のソースコードを参照できるようにするため）

```js
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./ch10/ex01/index.cjs"
/*!*****************************!*\
  !*** ./ch10/ex01/index.cjs ***!
  \*****************************/
(__unused_webpack_module, __unused_webpack_exports, __webpack_require__) {

eval("{const stats = __webpack_require__(/*! ./stats.cjs */ \"./ch10/ex01/stats.cjs\");\r\nconst BitSet = (__webpack_require__(/*! ./sets.cjs */ \"./ch10/ex01/sets.cjs\").BitSet);\r\n\r\nlet s = new BitSet(100);\r\ns.insert(10);\r\ns.insert(20);\r\ns.insert(30);\r\nlet average = stats.mean([...s]);\r\n\r\nconsole.log(average);\n\n//# sourceURL=webpack://preset-js/./ch10/ex01/index.cjs?\n}");

/***/ },

/***/ "./ch10/ex01/sets.cjs"
/*!****************************!*\
  !*** ./ch10/ex01/sets.cjs ***!
  \****************************/
(module) {

eval("{class AbstractSet {\r\n    has(x) {\r\n        throw new Error(\"Abstract method\");\r\n    }\r\n}\r\n\r\nclass NoSet extends AbstractSet {\r\n    constructor(set) {\r\n        super();\r\n        this.set = set;\r\n    }\r\n    has(x){ return !this.set.has(x); }\r\n    toString(){ return `{ x| x ∉ ${this.set.toString()} }`; }\r\n}\r\n\r\nclass RangeSet extends AbstractSet {\r\n    constructor(from,to){\r\n        super();\r\n        this.from = from;\r\n        this.to = to;\r\n    }\r\n    has(x){ return x >= this.from && x <= this.to; }\r\n    toString(){ return `{ x| ${this.from} ≤ x ≤ ${this.to} }`; }\r\n}\r\n\r\nclass AbstractEnumerableSet extends AbstractSet {\r\n    get size(){ throw new Error(\"Abstract method\"); }\r\n    [Symbol.iterator]() { throw new Error(\"Abstract method\"); }\r\n\r\n    isEmpty() { return this.size === 0; }\r\n    toString() { return `{ ${Array.from(this).join(\", \")} }`; }\r\n    equals(set){\r\n        if(!(set instanceof AbstractEnumerableSet)) return false;\r\n        if(this.size !== set.size) return false;\r\n        for(let element of this){\r\n            if(!set.has(element)) return false;\r\n        }\r\n        return true;\r\n    }\r\n}\r\n\r\nclass SingletonSet extends AbstractSet {\r\n    constructor(member){\r\n        super();\r\n        this.member = member;\r\n    }\r\n    has(x) { return x === this.member; }\r\n    get size() { return 1; }\r\n    *[Symbol.iterator]() { yield this.member; } \r\n}\r\n\r\nclass AbstractWritableSet extends AbstractSet {\r\n    insert(x) { throw new Error(\"Abstract method\"); }\r\n    remove(x) { throw new Error(\"Abstract method\"); }\r\n    add(set) {\r\n        for(let element of set){\r\n            this.insert(element);\r\n        }\r\n    }\r\n    substruct(set) {\r\n        for(let element of set){\r\n            this.remove(element);\r\n        }\r\n    }\r\n    intersect(set) {\r\n       for(let element of this){\r\n            if(!set.has(element)){\r\n                this.remove(element);\r\n            }\r\n        } \r\n    }\r\n}\r\n\r\nmodule.exports = class BitSet extends AbstractSet {\r\n    constructor(max){\r\n        super();\r\n        this.max = max;\r\n        this.n = 0;\r\n        this.numBytes = Math.floor(max / 8) + 1;\r\n        this.data = new Uint8Array(this.numBytes);\r\n    }\r\n\r\n    _valid(x) { return Number.isInteger(x) && x >= 0 && x < this.max; }\r\n    _has(byte, bit) { return (this.data[byte] & BitSet.bits[bit]) !== 0; }\r\n\r\n    has(x) {\r\n        if(this._valid(x)) {\r\n            let byte = Math.floor(max / 8);\r\n            let bit = byte % 8;\r\n            return this._has(byte, bit);\r\n        } else {\r\n            return false;\r\n        }\r\n    }\r\n    insert(x) {\r\n        if (this._valid(x)) {\r\n            let byte = Math.floor(max / 8);\r\n            let bit = byte % 8;\r\n            if(!this._has(byte,bit)) {\r\n                this.data[byte] |= BitSet.bits[bit];\r\n                this.n++;\r\n            } else {\r\n                throw new TypeError(\"Invalid set element: \" +x );\r\n            }\r\n        }\r\n    }\r\n    remove(x) {\r\n        if (this._valid(x)) {\r\n            let byte = Math.floor(max / 8);\r\n            let bit = byte % 8; \r\n            if(this._has(byte,bit)) {\r\n                this.data[byte] &= BitSet.masks[bit];\r\n                this.n--;\r\n            } else {\r\n                throw new TypeError(\"Invalid set element: \" +x );\r\n            }\r\n        }\r\n    }\r\n    get size() { return this.n; }\r\n    *[Symbol.iterator]() {\r\n        for(let i = 0; i <= this.max; i++){\r\n            if(this.has(i)){\r\n                yield i;\r\n            }\r\n        }\r\n    } \r\n}\r\n\n\n//# sourceURL=webpack://preset-js/./ch10/ex01/sets.cjs?\n}");

/***/ },

/***/ "./ch10/ex01/stats.cjs"
/*!*****************************!*\
  !*** ./ch10/ex01/stats.cjs ***!
  \*****************************/
(__unused_webpack_module, exports) {

eval("{const sum = ( x, y ) => x + y;\r\nconst square = x => x * x;\r\n\r\nexports.mean = data => data.reduce(sum)/data.length;\r\nexports.stddev = function(d) {\r\n    let m = exports.mean(d);\r\n    return Math.sqrt(d.map(x => x - m).map(square).reduce(sum)/(d.length-1));\r\n}\n\n//# sourceURL=webpack://preset-js/./ch10/ex01/stats.cjs?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./ch10/ex01/index.cjs");
/******/ 	
/******/ })()
;
```

##　productionでバインドした場合

・コードが圧縮される（ロード時間短縮のためだそう）

```js
(()=>{var t={800(t){class e{has(t){throw new Error("Abstract method")}}Symbol.iterator,Symbol.iterator,t.exports=class t extends e{constructor(t){super(),this.max=t,this.n=0,this.numBytes=Math.floor(t/8)+1,this.data=new Uint8Array(this.numBytes)}_valid(t){return Number.isInteger(t)&&t>=0&&t<this.max}_has(e,s){return 0!==(this.data[e]&t.bits[s])}has(t){if(this._valid(t)){let t=Math.floor(max/8),e=t%8;return this._has(t,e)}return!1}insert(e){if(this._valid(e)){let s=Math.floor(max/8),r=s%8;if(this._has(s,r))throw new TypeError("Invalid set element: "+e);this.data[s]|=t.bits[r],this.n++}}remove(e){if(this._valid(e)){let s=Math.floor(max/8),r=s%8;if(!this._has(s,r))throw new TypeError("Invalid set element: "+e);this.data[s]&=t.masks[r],this.n--}}get size(){return this.n}*[Symbol.iterator](){for(let t=0;t<=this.max;t++)this.has(t)&&(yield t)}}},724(t,e){const s=(t,e)=>t+e,r=t=>t*t;e.mean=t=>t.reduce(s)/t.length,e.stddev=function(t){let i=e.mean(t);return Math.sqrt(t.map(t=>t-i).map(r).reduce(s)/(t.length-1))}}};const e={};function s(r){const i=e[r];if(void 0!==i)return i.exports;const a=e[r]={exports:{}};return t[r](a,a.exports,s),a.exports}const r=s(724);let i=new(0,s(800).BitSet)(100);i.insert(10),i.insert(20),i.insert(30);let a=r.mean([...i]);console.log(a)})();
```