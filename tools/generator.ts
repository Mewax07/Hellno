import { writeFileSync } from "fs";

function randomString(len: number) {
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
    let out = "";
    for (let i = 0; i < len; i++)
        out += chars[Math.floor(Math.random() * chars.length)];
    return out;
}

function generateUser(id: number) {
    const name = `user_${id}_${randomString(4)}`;
    return {
        [name]: {
            email: `${name}@example.com`,
            username: name,
        },
    };
}

const TOTAL = 100_000;
const data = [];

console.log("Generating users...");

for (let i = 0; i < TOTAL; i++) {
    data.push(generateUser(i));
    if (i % 10_000 === 0) console.log(`→ ${i} generated`);
}

console.log("Saving JSON...");
writeFileSync("users.json", JSON.stringify(data, null, 2));

console.log("Done! File: users.json");
