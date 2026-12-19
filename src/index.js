import terms from "../data/terms.official.json" with { type: "json" };
export { terms };
// Context guards (audit 2026-12-20), mirrored from the cloud API engine:
// correct-sense context suppresses; unknown context is a hint only
// (context_check, not scored, never auto-corrected).
const RULES = {
  "菜單": { s: /餐廳|餐館|菜色|點菜|主廚|料理|菜單上|看菜單|今日菜單|套餐|小吃|夜市|咖啡廳|甜點/, c: /點擊|點選|按鈕|下拉|選項|主菜單|系統|介面|功能|設定|導覽|側邊|展開|網站|軟體/ },
  "質量": { s: /物體|物理|公斤|千克|kg|質量守恆|慣性|重力|原子|分子|天體|地球|太陽/, c: /產品|服務|高質量|質量好|質量差|質量問題|質量管理|質量檢驗|工程質量|施工|內容質量/ },
  "皮膚": { s: /皮膚科|敏感|保養|乾燥|過敏|臉部|手部|防曬|醫師|濕疹/, c: /角色|英雄|武器|限定|抽|購買|造型|遊戲|裝備|稀有/ },
  "數據": { s: /統計數據|實驗數據|觀測數據|科學數據/, c: /數據庫|大數據|數據分析|用戶數據|使用者數據|會員數據|數據中心|數據傳輸/ },
  "nerf": { s: /玩具|泡棉/, c: /遊戲|角色|武器|技能|平衡|版本|更新/ },
  "tank": { s: /水箱|油箱|坦克車/, c: /隊伍|角色|遊戲|扛傷|副本|團戰/ },
  "DPS": { s: /每秒傷害|數值/, c: /隊伍|角色|遊戲|輸出|副本|團戰/ }
};
export function check(text, termList = terms) {
  const sorted=[...termList].sort((a,b)=>b.source_term.length-a.source_term.length);
  const hits=[]; const used=[];
  for(const t of sorted){ let i=0; while((i=text.indexOf(t.source_term,i))!==-1){ const end=i+t.source_term.length;
    if(!used.some(([s,e])=>i<e&&end>s)){
      const r=RULES[t.source_term]; let verdict="confirm";
      if(r){ const win=text.slice(Math.max(0,i-14),Math.min(text.length,end+14));
        verdict=r.s.test(win)?"suppress":(r.c.test(win)?"confirm":"unknown"); }
      if(verdict!=="suppress"){ hits.push({index:i,...t,issue_type:verdict==="unknown"?"context_check":"non_taiwan_term",counts_toward_score:verdict!=="unknown"}); used.push([i,end]); }
    } i=end; }}
  hits.sort((a,b)=>a.index-b.index);
  let fixed=text; for(const h of [...hits].reverse()){ if(h.counts_toward_score===false) continue; fixed=fixed.slice(0,h.index)+h.taiwan_term+fixed.slice(h.index+h.source_term.length); }
  // LocRank Quality Score lqs-v1, same deductions as the cloud API:
  // S1 (money/account/legal/security) -10, S2 -4, context hints never deduct.
  const S1=new Set(["賬戶","賬單","激活碼"]);
  for(const h of hits) h.severity=h.counts_toward_score===false?"S3":(S1.has(h.source_term)||/金融|支付/.test(h.category||"")?"S1":"S2");
  const counts={S1:0,S2:0,S3:0};
  for(const h of hits) if(h.counts_toward_score!==false) counts[h.severity]++;
  const score=text.length?Math.max(0,100-10*counts.S1-4*counts.S2-counts.S3):100;
  const band=score>=95?"A":score>=85?"B":score>=70?"C":score>=50?"D":"E";
  return {hits,fixed,score,band,severity_counts:counts,score_version:"lqs-v1"};
}
