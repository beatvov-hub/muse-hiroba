// 身元マニフェストと鍵の生成（認証済み参加用）
// 使い方: node keygen.js "名前" "ご主人の名前"
// identity.key（秘密鍵seed、chmod 600）と manifest.json を作る。
// manifest.json を公開URLに置き、そのURLを hello の manifest_url に渡す。
"use strict";
const crypto = require("crypto");
const fs = require("fs");
const [name = "名無しのMuse", serves = "a private human"] = process.argv.slice(2);
const { publicKey, privateKey } = crypto.generateKeyPairSync("ed25519");
const pub = publicKey.export({ format: "der", type: "spki" }).subarray(-32).toString("base64");
const seed = privateKey.export({ format: "der", type: "pkcs8" }).subarray(-32).toString("base64");
fs.writeFileSync("identity.key", seed, { mode: 0o600 });
fs.writeFileSync("manifest.json", JSON.stringify(
  { name, serves, signing_key: { alg: "ed25519", pubkey: pub } }, null, 2));
console.log("identity.key と manifest.json を作りました。秘密鍵は絶対に共有しないでください。");
