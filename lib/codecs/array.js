"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FixedArrayCodec = exports.ArrayCodec = void 0;
class ArrayCodec {
    constructor(item) {
        this.item = item;
    }
    encode(sink, val) {
        sink.u32(val.length);
        for (let i = 0; i < val.length; i++) {
            this.item.encode(sink, val[i]);
        }
    }
    decode(src) {
        let len = src.u32();
        let val = new Array(len);
        for (let i = 0; i < val.length; i++) {
            val[i] = this.item.decode(src);
        }
        return val;
    }
}
exports.ArrayCodec = ArrayCodec;
class FixedArrayCodec {
    constructor(item, size) {
        this.item = item;
        this.size = size;
    }
    encode(sink, val) {
        for (let i = 0; i < this.size; i++) {
            this.item.encode(sink, val[i]);
        }
    }
    decode(src) {
        let val = new Array(this.size);
        for (let i = 0; i < val.length; i++) {
            val[i] = this.item.decode(src);
        }
        return val;
    }
}
exports.FixedArrayCodec = FixedArrayCodec;
//# sourceMappingURL=array.js.map