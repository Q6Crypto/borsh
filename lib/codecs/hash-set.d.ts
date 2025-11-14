import { Codec } from '../codec';
import { Sink } from '../sink';
import { Src } from '../src';
export declare class HashSetCodec<T> implements Codec<Set<T>> {
    readonly item: Codec<T>;
    constructor(item: Codec<T>);
    encode(sink: Sink, val: Set<T>): void;
    decode(src: Src): Set<T>;
}
//# sourceMappingURL=hash-set.d.ts.map