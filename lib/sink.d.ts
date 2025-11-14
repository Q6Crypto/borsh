import { Base58Bytes } from './type-util';
export declare class Sink {
    private pos;
    private buf;
    private view;
    constructor(capacity?: number);
    result(): Uint8Array;
    reserve(additional: number): void;
    private _allocate;
    u8(val: number): void;
    i8(val: number): void;
    u16(val: number): void;
    i16(val: number): void;
    u32(val: number): void;
    i32(val: number): void;
    u64(val: bigint): void;
    i64(val: bigint): void;
    u128(val: bigint): void;
    i128(val: bigint): void;
    f32(val: number): void;
    f64(val: number): void;
    bytes(val: Uint8Array): void;
    base58(val: Base58Bytes): void;
    string(val: string): void;
    bool(val: boolean): void;
}
//# sourceMappingURL=sink.d.ts.map