"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.address = exports.string = exports.binary = exports.i128 = exports.u128 = exports.i64 = exports.u64 = exports.i32 = exports.u32 = exports.i16 = exports.u16 = exports.i8 = exports.u8 = exports.f64 = exports.f32 = exports.bool = exports.unit = void 0;
const bs58_1 = __importDefault(require("bs58"));
const assert_1 = __importDefault(require("assert"));
exports.unit = {
    decode(src) {
        return undefined;
    },
    encode(sink, val) { }
};
exports.bool = {
    encode(sink, val) {
        sink.bool(val);
    },
    decode(src) {
        return src.bool();
    }
};
exports.f32 = {
    encode(sink, val) {
        sink.f32(val);
    },
    decode(src) {
        return src.f32();
    }
};
exports.f64 = {
    encode(sink, val) {
        sink.f64(val);
    },
    decode(src) {
        return src.f64();
    }
};
exports.u8 = {
    encode(sink, val) {
        sink.u8(val);
    },
    decode(src) {
        return src.u8();
    }
};
exports.i8 = {
    encode(sink, val) {
        sink.i8(val);
    },
    decode(src) {
        return src.i8();
    }
};
exports.u16 = {
    encode(sink, val) {
        sink.u16(val);
    },
    decode(src) {
        return src.u16();
    }
};
exports.i16 = {
    encode(sink, val) {
        sink.i16(val);
    },
    decode(src) {
        return src.i16();
    }
};
exports.u32 = {
    encode(sink, val) {
        sink.u32(val);
    },
    decode(src) {
        return src.u32();
    }
};
exports.i32 = {
    encode(sink, val) {
        sink.i32(val);
    },
    decode(src) {
        return src.i32();
    }
};
exports.u64 = {
    encode(sink, val) {
        sink.u64(val);
    },
    decode(src) {
        return src.u64();
    }
};
exports.i64 = {
    encode(sink, val) {
        sink.i64(val);
    },
    decode(src) {
        return src.i64();
    }
};
exports.u128 = {
    encode(sink, val) {
        sink.u128(val);
    },
    decode(src) {
        return src.u128();
    }
};
exports.i128 = {
    encode(sink, val) {
        sink.i128(val);
    },
    decode(src) {
        return src.i128();
    }
};
exports.binary = {
    encode(sink, val) {
        sink.u32(val.length);
        sink.bytes(val);
    },
    decode(src) {
        let len = src.u32();
        return src.bytes(len);
    }
};
exports.string = {
    encode(sink, val) {
        sink.string(val);
    },
    decode(src) {
        return src.string();
    }
};
exports.address = {
    encode(sink, val) {
        let bytes = bs58_1.default.decode(val);
        (0, assert_1.default)(bytes.length == 32);
        sink.bytes(bytes);
    },
    decode(src) {
        return src.base58(32);
    }
};
//# sourceMappingURL=primitives.js.map