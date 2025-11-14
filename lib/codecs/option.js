"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OptionCodec = void 0;
class OptionCodec {
    constructor(item) {
        this.item = item;
    }
    encode(sink, val) {
        if (val === undefined) {
            sink.u8(0);
        }
        else {
            sink.u8(1);
            this.item.encode(sink, val);
        }
    }
    decode(src) {
        let d = src.u8();
        switch (d) {
            case 0:
                return undefined;
            case 1:
                return this.item.decode(src);
            default:
                throw new Error(`Got unexpected discriminator value: ${d}`);
        }
    }
}
exports.OptionCodec = OptionCodec;
//# sourceMappingURL=option.js.map