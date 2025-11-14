"use strict";
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var _RefCodec_codec;
Object.defineProperty(exports, "__esModule", { value: true });
exports.RefCodec = void 0;
/**
 * A plug to insert self-reference to form a recursive type
 */
class RefCodec {
    constructor(fn) {
        this.fn = fn;
        _RefCodec_codec.set(this, void 0);
    }
    get codec() {
        if (__classPrivateFieldGet(this, _RefCodec_codec, "f")) {
            return __classPrivateFieldGet(this, _RefCodec_codec, "f");
        }
        else {
            return __classPrivateFieldSet(this, _RefCodec_codec, this.fn(), "f");
        }
    }
    encode(sink, val) {
        this.codec.encode(sink, val);
    }
    decode(src) {
        return this.codec.decode(src);
    }
}
exports.RefCodec = RefCodec;
_RefCodec_codec = new WeakMap();
//# sourceMappingURL=ref.js.map