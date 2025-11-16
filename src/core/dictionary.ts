import { concatUint8 } from "../utils/binary";

export class DictionaryPool {
    private map = new Map<string, number>();
    private values: string[] = [];

    add(s: string): number {
        const k = s === null || s === undefined ? "__null__" : s;
        if (this.map.has(k)) return this.map.get(k)!;
        const id = this.values.length + 1;
        this.map.set(k, id);
        this.values.push(k);
        return id;
    }

    size() {
        return this.values.length;
    }

    serialize(): Uint8Array {
        const enc = new TextEncoder();
        const chunks: Uint8Array[] = [];
        const header = new Uint8Array(4);
        new DataView(header.buffer).setUint32(0, this.values.length, true);
        chunks.push(header);
        for (const s of this.values) {
            const bytes = enc.encode(s);
            const lenB = new Uint8Array(4);
            new DataView(lenB.buffer).setUint32(0, bytes.length, true);
            chunks.push(lenB, bytes);
        }
        return concatUint8(chunks);
    }

    getById(id: number) {
        return this.values[id - 1];
    }
    getMap() {
        return this.map;
    }
    getValues() {
        return this.values;
    }
}
