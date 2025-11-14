import { Base58Bytes } from "./type-util";
export declare class Src {
    private buf;
    private view;
    private pos;
    constructor(buf: Uint8Array);
    u8(): number;
    i8(): number;
    u16(): number;
    i16(): number;
    u32(): number;
    i32(): number;
    u64(): bigint;
    i64(): bigint;
    u128(): bigint;
    i128(): bigint;
    f32(): number;
    f64(): number;
    bytes(len: number): Uint8Array;
    base58(len: number): Base58Bytes;
    string(): string;
    bool(): boolean;
    remaining(): number;
    private assertLength;
}
//# sourceMappingURL=src.d.ts.map