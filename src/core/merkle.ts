import { createHash } from "crypto";
import { concatUint8 } from "../utils/binary";

export interface MerkleNodeBinary {
    hash: Uint8Array;
    pairs: Array<[number, number]>;
}

export class MerkleBuilder {
    private nodes: MerkleNodeBinary[] = [];

    buildFromPairs(pairs: Array<[number, number]>): Uint8Array {
        pairs.sort((a, b) => a[0] - b[0]);
        const hash = this.computeHash(pairs);
        this.nodes.push({ hash, pairs: pairs.slice() });
        return hash;
    }

    private computeHash(pairs: Array<[number, number]>): Uint8Array {
        const buf = new Uint8Array(pairs.length * 8);
        const dv = new DataView(buf.buffer);
        for (let i = 0; i < pairs.length; i++) {
            dv.setUint32(i * 8 + 0, pairs[i][0], true);
            dv.setUint32(i * 8 + 4, pairs[i][1], true);
        }
        const h = createHash("sha256").update(buf).digest();
        return new Uint8Array(h);
    }

    serialize(): Uint8Array {
        const chunks: Uint8Array[] = [];
        const countB = new Uint8Array(4);
        new DataView(countB.buffer).setUint32(0, this.nodes.length, true);
        chunks.push(countB);
        for (const node of this.nodes) {
            chunks.push(node.hash);
            const pc = new Uint8Array(4);
            new DataView(pc.buffer).setUint32(0, node.pairs.length, true);
            chunks.push(pc);
            for (const [f, v] of node.pairs) {
                const b = new Uint8Array(8);
                const dv = new DataView(b.buffer);
                dv.setUint32(0, f, true);
                dv.setUint32(4, v, true);
                chunks.push(b);
            }
        }
        return concatUint8(chunks);
    }

    getNodes() {
        return this.nodes;
    }
}
