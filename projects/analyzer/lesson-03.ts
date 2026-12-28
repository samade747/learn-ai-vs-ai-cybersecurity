// Ali ke synthetic failures, 10:00 ke baad minutes mein
const failures = [0, 6, 8, 10];
let recent: number[] = [];

for (const now of failures) {
  recent.push(now);
  recent = recent.filter(time => now - time <= 5);
  console.log(now, recent, recent.length);
  if (recent.length >= 3) console.log("Security Alert");
}
