import { Codec } from '../codec';
import { Sink } from '../sink';
import { Src } from '../src';
export declare class ArrayCodec<T> implements Codec<T[]> {
    readonly item: Codec<T>;
    constructor(item: Codec<T>);
    encode(sink: Sink, val: T[]): void;
    decode(src: Src): T[];
}
export declare class FixedArrayCodec<T> implements Codec<T[]> {
    readonly item: Codec<T>;
    readonly size: number;
    constructor(item: Codec<T>, size: number);
    encode(sink: Sink, val: T[]): void;
    decode(src: Src): T[];
}
//# sourceMappingURL=array.d.ts.map