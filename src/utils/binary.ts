export function concatUint8(arrs: Uint8Array[]): Uint8Array {
    let total = 0;
    for (const a of arrs) total += a.length;
    const out = new Uint8Array(total);
    let p = 0;
    for (const a of arrs) {
        out.set(a, p);
        p += a.length;
    }
    return out;
}

export function align4(len: number) {
    return (4 - (len & 3)) & 3;
}

export function u32(n: number) {
    const b = new Uint8Array(4);
    new DataView(b.buffer).setUint32(0, n, true);
    return b;
}

export function u16(n: number) {
    const b = new Uint8Array(2);
    new DataView(b.buffer).setUint16(0, n, true);
    return b;
}

export function u8(n: number) {
    return new Uint8Array([n & 0xff]);
}
