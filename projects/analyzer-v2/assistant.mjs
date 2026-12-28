export function answer(question, rows) {
  const q = question.toLowerCase();
  const name = q.match(/\bdemo-[a-z0-9-]+/)?.[0];
  const selected = rows.filter(r => !name || r.account === name);
  if (!selected.length) return "Is filter aur waqt par account ka record nahi mila.";
  return selected.map(r => {
    const prefix = r.account + " — ";
    if (/hack|breach|compromise/.test(q)) return prefix+"Logs se account compromise confirm nahi hota. Owner se login aur device verify karein.";
    if (/score|risk|points/.test(q)) return prefix+r.score+"/100. "+r.points.filter(p=>p.value).map(p=>p.name+" +"+p.value).join(", ")+". Ye investigation ki priority hai.";
    if (/alert|kab/.test(q)) return prefix+(r.firstAlert ? "Pehla alert "+r.firstAlert+" UTC par bana." : "Abhi tak koi rule alert nahi bana.");
    if (/report|include/.test(q)) {
      const why = [r.firstAlert && "rule alert", r.prediction==="review" && "KNN review", r.score>=60 && "score 60 ya zyada"].filter(Boolean);
      return prefix+(why.length ? "Is waqt report banayen to account shamil hoga. Wajah — "+why.join(", "):"Abhi report ki koi condition poori nahi hui.");
    }
    if (/knn|review|summary|kyun|check|next|kya kar/.test(q)) return prefix+r.summary;
    return "Score, alert, report ya KNN ke baare mein poochein.";
  }).join("\n\n");
}
