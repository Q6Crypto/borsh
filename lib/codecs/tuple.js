"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TupleCodec = void 0;
class TupleCodec {
    constructor(tuple) {
        this.tuple = tuple;
        this.decode = this.createDecode();
        this.encode = this.createEncode();
    }
    createDecode() {
        let body = 'return [\n';
        for (let i = 0; i < this.tuple.length; i++) {
            body += `this.tuple[${i}].decode(src),\n`;
        }
        body += ']\n';
        return new Function('src', body);
    }
    createEncode() {
        let body = ``;
        for (let i = 0; i < this.tuple.length; i++) {
            body += `this.tuple[${i}].encode(sink, val[${i}])\n`;
        }
        return new Function('sink', 'val', body);
    }
}
exports.TupleCodec = TupleCodec;
//# sourceMappingURL=tuple.js.map