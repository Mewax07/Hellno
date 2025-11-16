import { concatUint8 } from "../utils/binary";

export class Columnizer {
    private columns = new Map<string, number[]>();

    addValue(column: string, valId: number) {
        if (!this.columns.has(column)) this.columns.set(column, []);
        this.columns.get(column)!.push(valId);
    }

    serialize(dict: { add: (s: string) => number }): Uint8Array {
        const chunks: Uint8Array[] = [];
        const names = Array.from(this.columns.keys());
        const header = new Uint8Array(4);
        new DataView(header.buffer).setUint32(0, names.length, true);
        chunks.push(header);
        for (const name of names) {
            const nameId = dict.add(name);
            const nameIdB = new Uint8Array(4);
            new DataView(nameIdB.buffer).setUint32(0, nameId, true);
            const vals = this.columns.get(name)!;
            const rowCountB = new Uint8Array(4);
            new DataView(rowCountB.buffer).setUint32(0, vals.length, true);
            chunks.push(nameIdB, rowCountB);
            for (const v of vals) {
                const vb = new Uint8Array(4);
                new DataView(vb.buffer).setUint32(0, v, true);
                chunks.push(vb);
            }
        }
        return concatUint8(chunks);
    }

    getColumns() {
        return this.columns;
    }
}
