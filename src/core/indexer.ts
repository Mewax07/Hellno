import { concatUint8 } from "../utils/binary";

export class IndexTable {
    private entries = new Array<{ keyId: number; hash: Uint8Array }>();

    add(keyId: number, hash: Uint8Array) {
        this.entries.push({ keyId, hash });
    }

    serialize(): Uint8Array {
        const chunks: Uint8Array[] = [];
        const hdr = new Uint8Array(4);
        new DataView(hdr.buffer).setUint32(0, this.entries.length, true);
        chunks.push(hdr);
        for (const e of this.entries) {
            const kb = new Uint8Array(4);
            new DataView(kb.buffer).setUint32(0, e.keyId, true);
            chunks.push(kb, e.hash);
        }
        return concatUint8(chunks);
    }
}
