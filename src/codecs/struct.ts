import { Codec, GetCodecType } from "../codec";
import { Sink } from "../sink";
import { Src } from "../src";
import { propAccess, propName } from "../util";

export type GetStructType<Props> = {
  [K in keyof Props]: GetCodecType<Props[K]>;
};

type Props<S> = {
  [K in keyof S]: Codec<S>;
};

export class StructCodec<S> implements Codec<S> {
  encode: (sink: Sink, val: S) => void;
  decode: (src: Src) => S;

  constructor(public readonly props: Props<S>) {
    this.decode = this.createDecode();
    this.encode = this.createEncode();
  }

  private createDecode(): any {
    let body = "let result = {}\n";
    let keys = Object.keys(this.props);
    for (let i = 0; i < keys.length; i++) {
      let key = keys[i];
      body += `if (src.remaining() > 0) {\n`;
      body += `  try {\n`;
      body += `    result${propAccess(key)} = this.props${propAccess(
        key
      )}.decode(src)\n`;
      body += `  } catch (e) {\n`;
      body += `    if (e instanceof RangeError) {\n`;
      // Set this field and all remaining fields to undefined
      for (let j = i; j < keys.length; j++) {
        body += `      result${propAccess(keys[j])} = undefined\n`;
      }
      body += `      return result\n`;
      body += `    }\n`;
      body += `    throw e\n`;
      body += `  }\n`;
      body += `} else {\n`;
      // Set this field and all remaining fields to undefined
      for (let j = i; j < keys.length; j++) {
        body += `  result${propAccess(keys[j])} = undefined\n`;
      }
      body += `  return result\n`;
      body += `}\n`;
    }
    body += "return result\n";
    return new Function("src", body);
  }

  private createEncode(): any {
    let body = ``;
    for (let key in this.props) {
      let a = propAccess(key);
      body += `this.props${a}.encode(sink, val${a})\n`;
    }
    return new Function("sink", "val", body);
  }
}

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
