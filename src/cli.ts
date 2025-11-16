import { encodeQ_OBJ } from "./encoder";
import { readFileSync, writeFileSync } from "fs";

async function main() {
    const inPath = process.argv[2];
    const outPath = process.argv[3];
    if (!inPath || !outPath) {
        console.log("Usage: bun run src/cli.ts input.json output.qobj");
        process.exit(1);
    }
    const raw = JSON.parse(readFileSync(inPath, "utf8"));
    const bin = await encodeQ_OBJ(raw);
    writeFileSync(outPath, Buffer.from(bin));
    console.log("Wrote", outPath, "size:", bin.length);
}

main();
