const neighbors: [string, number, number][] = [
  ["A", 1, 2],
  ["B", 4, 1],
  ["C", 2, 2]
];
const distances = neighbors.map(([name, failed, success]) => ({
  name, distance: Math.hypot(4 - failed, 2 - success)
}));
distances.sort((a, b) => a.distance - b.distance);
console.log(distances);
