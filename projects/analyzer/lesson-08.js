function explain(row, limit, logs) {
  const alert = row.peak >= limit;
  const review = row.prediction === 'review';
  const activity = logs.filter(e => e.account === row.account);
  const lastFailure = activity.filter(e => e.result === 'failure').at(-1);
  const later = lastFailure && activity.find(e => e.time > lastFailure.time && e.result === 'success');
  const rule = alert ? 'Rule ka alert bana' : 'Rule ka alert nahi bana';
  const reason = alert === review ? '' : ' Dono ke faislay alag hain.';
  const action = alert || review
    ? later ? later.time+' UTC ka successful login account owner se verify karein. Ghalat password bhi failures ki wajah ho sakta hai.'
            : 'Login times aur device history ko authorized records se verify karein.'
    : 'Is sample mein routine monitoring jari rakhein.';
  return `<article lang="ur-Latn"><b>${row.account}</b>
    <p>${rule}. 5 minutes mein sab se zyada ${row.peak} failures hue. Limit ${limit} hai.</p>
    <p>KNN ne peak ${row.peak} aur din ke ${row.successes} successful logins dekhe. 3 mein se ${row.votes} neighbors ne review ko vote diya. Prediction <b>${row.prediction}</b>.${reason}</p>
    <div>${action}</div>
    <details><summary>Teen neighbors ke votes dekhein</summary>
    ${row.nearest.map(([p,s,label]) => '<p>Peak '+p+' · Successes '+s+' → '+label+'</p>').join('')}</details></article>`;
}
