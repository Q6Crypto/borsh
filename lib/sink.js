"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Sink = void 0;
const assert_1 = __importDefault(require("assert"));
const bs58_1 = __importDefault(require("bs58"));
class Sink {
    // Small default initial capacity for a client side,
    // but a maximum of what we can pass to Solana
    constructor(capacity = 1280) {
        this.pos = 0;
        this.buf = Buffer.alloc(capacity);
        this.view = new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength);
    }
    result() {
        return this.buf.subarray(0, this.pos);
    }
    reserve(additional) {
        if (this.buf.length - this.pos < additional) {
            this._allocate(this.pos + additional);
        }
    }
    _allocate(cap) {
        cap = Math.max(cap, this.buf.length * 2);
        let buf = Buffer.alloc(cap);
        buf.set(this.buf);
        this.buf = buf;
        this.view = new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength);
    }
    u8(val) {
        this.reserve(1);
        this.view.setUint8(this.pos, val);
        this.pos += 1;
    }
    i8(val) {
        this.reserve(1);
        this.view.setInt8(this.pos, val);
        this.pos += 1;
    }
    u16(val) {
        this.reserve(2);
        this.view.setUint16(this.pos, val, true);
        this.pos += 2;
    }
    i16(val) {
        this.reserve(2);
        this.view.setInt16(this.pos, val, true);
        this.pos += 2;
    }
    u32(val) {
        this.reserve(4);
        this.view.setUint32(this.pos, val, true);
        this.pos += 4;
    }
    i32(val) {
        this.reserve(4);
        this.view.setInt32(this.pos, val, true);
        this.pos += 4;
    }
    u64(val) {
        this.reserve(8);
        this.view.setBigUint64(this.pos, val, true);
        this.pos += 8;
    }
    i64(val) {
        this.reserve(8);
        this.view.setBigInt64(this.pos, val, true);
        this.pos += 8;
    }
    u128(val) {
        this.u64(val & 0xffffffffffffffffn);
        this.u64(val >> 64n);
    }
    i128(val) {
        let base = 2n ** 128n;
        val = (val + base) % base;
        this.u128(val);
    }
    f32(val) {
        this.reserve(4);
        this.view.setFloat32(this.pos, val);
        this.pos += 4;
    }
    f64(val) {
        this.reserve(8);
        this.view.setFloat64(this.pos, val);
        this.pos += 8;
    }
    bytes(val) {
        this.reserve(val.length);
        this.buf.set(val, this.pos);
        this.pos += val.length;
    }
    base58(val) {
        this.bytes(bs58_1.default.decode(val));
    }
    string(val) {
        let size = Buffer.byteLength(val);
        this.u32(size);
        this.reserve(size);
        let written = this.buf.write(val, this.pos);
        (0, assert_1.default)(written === size);
        this.pos += size;
    }
    bool(val) {
        this.u8(val ? 1 : 0);
    }
}
exports.Sink = Sink;
//# sourceMappingURL=sink.js.map