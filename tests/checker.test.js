import assert from "node:assert";
import {check,terms} from "../src/index.js";
assert.equal(terms.length,41);
const r=check("這個軟件在服務器上播放視頻");
assert.equal(r.hits.length,3);
assert.equal(r.fixed,"這個軟體在伺服器上播放影片");
console.log("ok",r);
