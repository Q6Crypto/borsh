"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HashSetCodec = void 0;
class HashSetCodec {
    constructor(item) {
        this.item = item;
    }
    encode(sink, val) {
        sink.u32(val.size);
        for (let value of val) {
            this.item.encode(sink, value);
        }
    }
    decode(src) {
        let len = src.u32();
        let res = new Set();
        for (let i = 0; i < len; i++) {
            let value = this.item.decode(src);
            res.add(value);
        }
        return res;
    }
}
exports.HashSetCodec = HashSetCodec;
//# sourceMappingURL=hash-set.js.map