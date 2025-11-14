"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HashMapCodec = void 0;
class HashMapCodec {
    constructor(key, value) {
        this.key = key;
        this.value = value;
    }
    encode(sink, val) {
        sink.u32(val.size);
        for (let [key, value] of val) {
            this.key.encode(sink, key);
            this.value.encode(sink, value);
        }
    }
    decode(src) {
        let len = src.u32();
        let res = new Map();
        for (let i = 0; i < len; i++) {
            let key = this.key.decode(src);
            let value = this.value.decode(src);
            res.set(key, value);
        }
        return res;
    }
}
exports.HashMapCodec = HashMapCodec;
//# sourceMappingURL=hash-map.js.map