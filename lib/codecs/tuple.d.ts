import { Codec, GetCodecType } from '../codec';
import { Sink } from '../sink';
import { Src } from '../src';
export type GetTupleType<T> = {
    [I in keyof T]: GetCodecType<T[I]>;
};
export declare class TupleCodec<T extends any[]> implements Codec<T> {
    readonly tuple: T;
    encode: (sink: Sink, val: T) => void;
    decode: (src: Src) => T;
    constructor(tuple: T);
    private createDecode;
    private createEncode;
}
//# sourceMappingURL=tuple.d.ts.map