import { Codec, GetCodecType } from "../codec";
import { Sink } from "../sink";
import { Src } from "../src";
export type GetStructType<Props> = {
    [K in keyof Props]: GetCodecType<Props[K]>;
};
type Props<S> = {
    [K in keyof S]: Codec<S>;
};
export declare class StructCodec<S> implements Codec<S> {
    readonly props: Props<S>;
    encode: (sink: Sink, val: S) => void;
    decode: (src: Src) => S;
    constructor(props: Props<S>);
    private createDecode;
    private createEncode;
}
export {};
//# sourceMappingURL=struct.d.ts.map