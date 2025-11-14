import { Codec } from '../codec';
import { Sink } from '../sink';
import { Src } from '../src';
import { Simplify } from '../type-util';
export interface Variant<T> {
    discriminator: number | bigint;
    value: Codec<T>;
}
type ValueProp<T> = [undefined] extends [T] ? {
    value?: T;
} : {
    value: T;
};
export type GetSumType<Variants> = {
    [K in keyof Variants]: Variants[K] extends Variant<infer C> ? Simplify<{
        kind: K;
    } & ValueProp<C>> : never;
}[keyof Variants];
/**
 * Represents rust enum type.
 *
 * Because `enum` is a reserved keyword in TypeScript we'll name it as [sum](https://en.wikipedia.org/wiki/Tagged_union)
 */
export declare class SumCodec<Variants extends Record<string, Variant<any>>> implements Codec<GetSumType<Variants>> {
    readonly discriminatorType: number;
    readonly variants: Variants;
    encode: (sink: Sink, val: GetSumType<Variants>) => void;
    decode: (src: Src) => GetSumType<Variants>;
    constructor(discriminatorType: number, variants: Variants);
    private generateVariantProps;
    private createEncode;
    private createDecode;
    private getDiscriminatorType;
    private getDiscLiteral;
    private unexpectedKind;
    private unexpectedDiscriminator;
}
export {};
//# sourceMappingURL=enum.d.ts.map