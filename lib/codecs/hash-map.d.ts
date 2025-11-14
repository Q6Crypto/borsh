import { Codec } from '../codec';
import { Sink } from '../sink';
import { Src } from '../src';
export declare class HashMapCodec<K, V> implements Codec<Map<K, V>> {
    readonly key: Codec<K>;
    readonly value: Codec<V>;
    constructor(key: Codec<K>, value: Codec<V>);
    encode(sink: Sink, val: Map<K, V>): void;
    decode(src: Src): Map<K, V>;
}
//# sourceMappingURL=hash-map.d.ts.map