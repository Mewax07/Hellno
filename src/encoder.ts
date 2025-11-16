import { DictionaryPool } from "./core/dictionary";
import { MerkleBuilder } from "./core/merkle";
import { Columnizer } from "./core/columnizer";
import { IndexTable } from "./core/indexer";
import { Q_OBJ_Writer } from "./core/writer";

export async function encodeQ_OBJ(inputArr: any[]): Promise<Uint8Array> {
    const dict = new DictionaryPool();
    const merkle = new MerkleBuilder();
    const columns = new Columnizer();
    const index = new IndexTable();

    // Strategy: for array of single-key objects (users), produce columns:
    // "keys" (key names), "email", "username"; merkle nodes for each user using fieldId->valueId pairs
    for (const entry of inputArr) {
        const key = Object.keys(entry)[0];
        const obj = entry[key];

        const keyId = dict.add(key);
        const emailId = dict.add(obj.email);
        const usernameId = dict.add(obj.username);

        // columns
        columns.addValue("keys", keyId);
        columns.addValue("email", emailId);
        columns.addValue("username", usernameId);

        // merkle node: field ids should come from dict for "email" and "username" keys themselves
        const emailFieldId = dict.add("email");
        const usernameFieldId = dict.add("username");

        const pairs: [number, number][] = [
            [emailFieldId, emailId],
            [usernameFieldId, usernameId],
        ];

        const hash = merkle.buildFromPairs(pairs);
        index.add(keyId, hash);
    }

    const dictBuf = dict.serialize();
    const merkleBuf = merkle.serialize();
    const columnsBuf = columns.serialize(dict);
    const indexBuf = index.serialize();
    const meta = new TextEncoder().encode(
        JSON.stringify({
            created: Date.now(),
            rows: columns.getColumns().get("keys")?.length ?? 0,
        })
    );

    const writer = new Q_OBJ_Writer();
    return writer.writeBinary({
        dict: dictBuf,
        merkle: merkleBuf,
        columns: columnsBuf,
        index: indexBuf,
        meta,
    });
}
