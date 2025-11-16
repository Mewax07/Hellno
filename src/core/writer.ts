import { align4 } from "../utils/binary";

export class Q_OBJ_Writer {
    writeBinary(sections: {
        dict: Uint8Array;
        merkle: Uint8Array;
        columns: Uint8Array;
        index: Uint8Array;
        meta: Uint8Array;
    }) {
        const headerSize = 32;
        let cursor = headerSize;

        const padAndPlace = (buf: Uint8Array) => {
            const pad = align4(cursor);
            cursor += pad;
            const offset = cursor;
            cursor += buf.length;
            return { offset, pad };
        };

        const d = padAndPlace(sections.dict);
        const m = padAndPlace(sections.merkle);
        const c = padAndPlace(sections.columns);
        const i = padAndPlace(sections.index);
        const meta = padAndPlace(sections.meta);

        const totalSize = cursor;
        const out = new Uint8Array(totalSize);
        const dv = new DataView(out.buffer);

        out.set(new TextEncoder().encode("QOBJ"), 0);
        dv.setUint16(4, 1, true); // version
        dv.setUint16(6, 0, true); // flags

        const offsets = [d.offset, m.offset, c.offset, i.offset, meta.offset];
        for (let idx = 0; idx < offsets.length; idx++) {
            dv.setUint32(8 + idx * 4, offsets[idx], true);
        }

        let pos = headerSize;
        const writeSec = (sec: Uint8Array) => {
            const p = align4(pos);
            pos += p;
            out.set(sec, pos);
            pos += sec.length;
        };

        writeSec(sections.dict);
        writeSec(sections.merkle);
        writeSec(sections.columns);
        writeSec(sections.index);
        writeSec(sections.meta);

        return out;
    }
}
