"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Src = void 0;
const bs58_1 = __importDefault(require("bs58"));
class Src {
    constructor(buf) {
        this.buf = buf;
        this.pos = 0;
        this.view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
    }
    u8() {
        let val = this.view.getUint8(this.pos);
        this.pos += 1;
        return val;
    }
    i8() {
        let val = this.view.getInt8(this.pos);
        this.pos += 1;
        return val;
    }
    u16() {
        let val = this.view.getUint16(this.pos, true);
        this.pos += 2;
        return val;
    }
    i16() {
        let val = this.view.getInt16(this.pos, true);
        this.pos += 2;
        return val;
    }
    u32() {
        let val = this.view.getUint32(this.pos, true);
        this.pos += 4;
        return val;
    }
    i32() {
        let val = this.view.getInt32(this.pos, true);
        this.pos += 4;
        return val;
    }
    u64() {
        let val = this.view.getBigUint64(this.pos, true);
        this.pos += 8;
        return val;
    }
    i64() {
        let val = this.view.getBigInt64(this.pos, true);
        this.pos += 8;
        return val;
    }
    u128() {
        let lo = this.u64();
        let hi = this.u64();
        return lo + (hi << 64n);
    }
    i128() {
        let lo = this.u64();
        let hi = this.i64();
        return lo + (hi << 64n);
    }
    f32() {
        let val = this.view.getFloat32(this.pos, true);
        this.pos += 4;
        return val;
    }
    f64() {
        let val = this.view.getFloat64(this.pos, true);
        this.pos += 8;
        return val;
    }
    bytes(len) {
        this.assertLength(len);
        let val = this.buf.subarray(this.pos, this.pos + len);
        this.pos += len;
        return val;
    }
    base58(len) {
        return bs58_1.default.encode(this.bytes(len));
    }
    string() {
        let len = this.u32();
        this.assertLength(len);
        let val = Buffer.from(this.buf.buffer, this.buf.byteOffset + this.pos, len).toString("utf-8");
        this.pos += len;
        return val;
    }
    bool() {
        return !!this.u8();
    }
    remaining() {
        return this.buf.length - this.pos;
    }
    assertLength(len) {
        if (this.buf.length - this.pos < len) {
            throw new RangeError("Unexpected end of input");
        }
    }
}
exports.Src = Src;
//# sourceMappingURL=src.js.map