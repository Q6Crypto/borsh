import { Codec } from '../codec';
import { Sink } from '../sink';
import { Src } from '../src';
/**
 * A plug to insert self-reference to form a recursive type
 */
export declare class RefCodec<T> implements Codec<T> {
    #private;
    private fn;
    constructor(fn: () => Codec<T>);
    get codec(): Codec<T>;
    encode(sink: Sink, val: T): void;
    decode(src: Src): T;
}
//# sourceMappingURL=ref.d.ts.map