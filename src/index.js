import terms from "../data/terms.official.json" with { type: "json" };
export { terms };
export function check(text, termList = terms) {
  const sorted=[...termList].sort((a,b)=>b.source_term.length-a.source_term.length);
  const hits=[]; const used=[];
  for(const t of sorted){ let i=0; while((i=text.indexOf(t.source_term,i))!==-1){ const end=i+t.source_term.length; if(!used.some(([s,e])=>i<e&&end>s)){hits.push({index:i,...t}); used.push([i,end]);} i=end; }}
  hits.sort((a,b)=>a.index-b.index);
  let fixed=text; for(const h of [...hits].reverse()) fixed=fixed.slice(0,h.index)+h.taiwan_term+fixed.slice(h.index+h.source_term.length);
  const score=text.length?Math.max(0,Math.round(100-hits.length*8)):100;
  return {hits,fixed,score};
}
