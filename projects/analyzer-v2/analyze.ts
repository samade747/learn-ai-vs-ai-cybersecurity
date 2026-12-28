type Login = { time: string, account: string, result: "failure" | "success" }
const seconds = (time: string) => {
  const [h,m,s] = time.split(":").map(Number)
  return h*3600 + m*60 + s
}

// Three nearest neighbors. Each synthetic training row contains
// [peak failures in five minutes, daily successes, review label].
const examples: [number, number, string][] = [
  [0,1,"routine"], [1,1,"routine"], [1,2,"routine"],
  [3,0,"review"], [3,2,"review"], [4,1,"review"]
]
export function explainKNN(peak: number, successes: number) {
  const distance = ([p,s]: typeof examples[number]) => Math.hypot(peak-p, successes-s)
  const nearest = [...examples].sort((a,b) => distance(a)-distance(b) || b[0]-a[0] || a[1]-b[1]).slice(0,3)
  const votes = nearest.filter(row => row[2] === "review").length
  return {votes, prediction: votes >= 2 ? "review" : "routine", nearest}
}
export function predict(peak: number, successes: number) {
  return explainKNN(peak, successes).prediction
}

export function analyze(input: unknown) {
  if (!Array.isArray(input)) throw Error("Expected an array of synthetic logins")
  const events: Login[] = input.map((e,i) => {
    if (!e || typeof e.time !== "string" || !/^([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/.test(e.time)
        || typeof e.account !== "string" || !/^demo-[a-z0-9-]+$/.test(e.account)
        || !["failure","success"].includes(e.result)) throw Error("Invalid login at row " + (i+1))
    return e
  })
  const groups = new Map<string, Login[]>()
  for (const event of events.sort((a,b) => seconds(a.time)-seconds(b.time))) {
    if (!groups.has(event.account)) groups.set(event.account, [])
    groups.get(event.account)!.push(event)
  }
  return Array.from(groups, ([account, rows]) => {
    const failures = rows.filter(e => e.result === "failure")
    const successes = rows.length - failures.length
    let start = 0, peak = 0
    let firstAlert: string | null = null
    for (const [end,event] of failures.entries()) {
      // Drop failures older than five minutes.
      while (seconds(event.time) - seconds(failures[start].time) > 300) start++
      const count = end - start + 1
      peak = Math.max(peak, count)
      if (count >= 3 && !firstAlert) firstAlert = event.time
    }
    return {account, failures: failures.length, successes, peak, firstAlert, prediction: predict(peak, successes)}
  })
}
