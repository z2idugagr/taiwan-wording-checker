import assert from "node:assert";
import {check,terms} from "../src/index.js";
assert.equal(terms.length,45);
const r=check("這個軟件在服務器上播放視頻");
assert.equal(r.hits.length,3);
assert.equal(r.fixed,"這個軟體在伺服器上播放影片");
// audit 2026-12-20 context guards + missing terms
assert.equal(check("餐廳的菜單和物體的質量").hits.length,0);
assert.equal(check("餐廳的菜單和物體的質量").score,100);
assert.equal(check("點擊主菜單").fixed,"點擊主選單");
assert.equal(check("產品質量很好").fixed,"產品品質很好");
assert.equal(check("搜索默認短信用戶").fixed,"搜尋預設簡訊使用者");
assert.equal(check("這個皮膚").score,100);
assert.equal(r.score,88); // 3 S2 findings x -4, lqs-v1
assert.equal(check("搜索用戶").score,92); // matches cloud API
assert.equal(check("賬戶激活碼").score,80); // 2 S1 findings x -10
assert.equal(check("搜索用戶").band,"B");
console.log("ok",r);
