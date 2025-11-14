"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SumCodec = void 0;
const util_1 = require("../util");
const primitives_1 = require("./primitives");
/**
 * Represents rust enum type.
 *
 * Because `enum` is a reserved keyword in TypeScript we'll name it as [sum](https://en.wikipedia.org/wiki/Tagged_union)
 */
class SumCodec {
    constructor(discriminatorType, variants) {
        this.discriminatorType = discriminatorType;
        this.variants = variants;
        this.generateVariantProps();
        this.encode = this.createEncode();
        this.decode = this.createDecode();
    }
    generateVariantProps() {
        for (let name in this.variants) {
            this['_' + name] = this.variants[name].value;
        }
    }
    createEncode() {
        let body = `switch (val.kind) {\n`;
        for (let name in this.variants) {
            let v = this.variants[name];
            body += `case ${JSON.stringify(name)}: {\n`;
            body += `sink.${this.getDiscriminatorType()}(${this.getDiscLiteral(v.discriminator)})\n`;
            if (v.value === primitives_1.unit) {
                // nothing to encode
            }
            else {
                body += `this${(0, util_1.propAccess)('_' + name)}.encode(sink, val.value)\n`;
            }
            body += `return\n`;
            body += '}\n';
        }
        body += `default: throw this.unexpectedKind(val.kind)\n`;
        body += '}\n';
        return new Function('sink', body);
    }
    createDecode() {
        let body = `let discriminator = src.${this.getDiscriminatorType()}()\n`;
        body += `switch(discriminator) {\n`;
        for (let name in this.variants) {
            let v = this.variants[name];
            let kind = JSON.stringify(name);
            body += `case ${this.getDiscLiteral(v.discriminator)}: {\n`;
            if (v.value === primitives_1.unit) {
                body += `return {kind: ${kind}}\n`;
            }
            else {
                body += `let value = this${(0, util_1.propAccess)('_' + name)}.decode(src)\n`;
                body += `return {kind: ${kind}, value}\n`;
            }
            body += '}\n';
        }
        body += `default: throw this.unexpectedDiscriminator(discriminator)\n`;
        body += '}\n';
        return new Function('src', body);
    }
    getDiscriminatorType() {
        switch (this.discriminatorType) {
            case 1:
                return 'u8';
            case 2:
                return 'u16';
            case 4:
                return 'u32';
            case 8:
                return 'u64';
            default:
                throw new Error(`Only 1, 2, 4 and 8 byte discriminators are supported, but got ${this.discriminatorType}`);
        }
    }
    getDiscLiteral(index) {
        if (this.discriminatorType > 4) {
            return index + 'n';
        }
        else {
            return index + '';
        }
    }
    unexpectedKind(kind) {
        return new Error(`Got unexpected value kind - ${kind}`);
    }
    unexpectedDiscriminator(d) {
        return new Error(`Got unexpected discriminator value: ${d} does not match any known case`);
    }
}
exports.SumCodec = SumCodec;
//# sourceMappingURL=enum.js.map