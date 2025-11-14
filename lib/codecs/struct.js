"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StructCodec = void 0;
const util_1 = require("../util");
class StructCodec {
    constructor(props) {
        this.props = props;
        this.decode = this.createDecode();
        this.encode = this.createEncode();
    }
    createDecode() {
        let body = "let result = {}\n";
        let keys = Object.keys(this.props);
        for (let i = 0; i < keys.length; i++) {
            let key = keys[i];
            body += `if (src.remaining() > 0) {\n`;
            body += `  try {\n`;
            body += `    result${(0, util_1.propAccess)(key)} = this.props${(0, util_1.propAccess)(key)}.decode(src)\n`;
            body += `  } catch (e) {\n`;
            body += `    if (e instanceof RangeError) {\n`;
            // Set this field and all remaining fields to undefined
            for (let j = i; j < keys.length; j++) {
                body += `      result${(0, util_1.propAccess)(keys[j])} = undefined\n`;
            }
            body += `      return result\n`;
            body += `    }\n`;
            body += `    throw e\n`;
            body += `  }\n`;
            body += `} else {\n`;
            // Set this field and all remaining fields to undefined
            for (let j = i; j < keys.length; j++) {
                body += `  result${(0, util_1.propAccess)(keys[j])} = undefined\n`;
            }
            body += `  return result\n`;
            body += `}\n`;
        }
        body += "return result\n";
        return new Function("src", body);
    }
    createEncode() {
        let body = ``;
        for (let key in this.props) {
            let a = (0, util_1.propAccess)(key);
            body += `this.props${a}.encode(sink, val${a})\n`;
        }
        return new Function("sink", "val", body);
    }
}
exports.StructCodec = StructCodec;
// export class StructCodec<S> implements Codec<S> {
//     constructor(public readonly props: Props<S>) {}
//
//     encode(sink: Sink, val: S): void {
//         throw new Error('Method not implemented.')
//     }
//
//     decode(src: Src): S {
//         let result: any = {}
//         for (let key in this.props) {
//             result[key] = this.props[key].decode(src)
//         }
//         return result
//     }
// }
//# sourceMappingURL=struct.js.map