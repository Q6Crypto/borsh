"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.array = array;
exports.fixedArray = fixedArray;
exports.struct = struct;
exports.tuple = tuple;
exports.hashMap = hashMap;
exports.hashSet = hashSet;
exports.option = option;
exports.sum = sum;
exports.ref = ref;
const array_1 = require("./codecs/array");
const enum_1 = require("./codecs/enum");
const hash_map_1 = require("./codecs/hash-map");
const hash_set_1 = require("./codecs/hash-set");
const option_1 = require("./codecs/option");
const ref_1 = require("./codecs/ref");
const struct_1 = require("./codecs/struct");
const tuple_1 = require("./codecs/tuple");
__exportStar(require("./codecs/primitives"), exports);
/**
 * Dynamically sized array of elements
 */
function array(item) {
    return new array_1.ArrayCodec(item);
}
function fixedArray(item, size) {
    return new array_1.FixedArrayCodec(item, size);
}
function struct(props) {
    return new struct_1.StructCodec(props);
}
function tuple(tuple) {
    return new tuple_1.TupleCodec(tuple);
}
function hashMap(key, value) {
    return new hash_map_1.HashMapCodec(key, value);
}
function hashSet(item) {
    return new hash_set_1.HashSetCodec(item);
}
function option(item) {
    return new option_1.OptionCodec(item);
}
/**
 * Forms a rust enum type.
 *
 * Because `enum` is a reserved keyword in TypeScript we'll refer to it as [sum](https://en.wikipedia.org/wiki/Tagged_union)
 */
function sum(discriminatorType, variants) {
    return new enum_1.SumCodec(discriminatorType, variants);
}
/**
 * A plug to insert self-reference to form a recursive type
 */
function ref(fn) {
    return new ref_1.RefCodec(fn);
}
//# sourceMappingURL=dsl.js.map