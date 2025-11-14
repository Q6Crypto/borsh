import { Codec } from '../codec';
import { Sink } from '../sink';
import { Src } from '../src';
export declare class OptionCodec<T> implements Codec<T | undefined> {
    readonly item: Codec<T>;
    constructor(item: Codec<T>);
    encode(sink: Sink, val: T | undefined): void;
    decode(src: Src): T | undefined;
}
//# sourceMappingURL=option.d.ts.map