const tasks = [
  { name: "Write report", start: "09:30", end: "11:00", priority: "Medium" },
  { name: "Lunch", start: "12:00", end: "13:00", priority: "Low" },
  { name: "Team meeting", start: "09:00", end: "10:00", priority: "High" },
  { name: "Email", start: "11:00", end: "11:30", priority: "Low" },
  { name: "Call client", start: "12:30", end: "13:30", priority: "High" },
  { name: "Code review", start: "10:30", end: "11:30", priority: "High" }
];

function sortByStartTime(list) {
  return [...list].sort((a, b) => a.start.localeCompare(b.start));
}

function groupByPriority(list) {
  const groups = new Map();
  for (const task of list) {
    if (!groups.has(task.priority)) {
      groups.set(task.priority, []);
    }
    groups.get(task.priority).push(task);
  }
  return groups;
}

function findOverlaps(list) {
  const sorted = sortByStartTime(list);
  const overlaps = [];
  for (let i = 0; i < sorted.length; i++) {
    for (let j = i + 1; j < sorted.length && sorted[j].start < sorted[i].end; j++) {
      overlaps.push([sorted[i].name, sorted[j].name]);
    }
  }
  return overlaps;
}

function estimateMemory(list) {
  return new TextEncoder().encode(JSON.stringify(list)).length;
}

console.log("Sorted by start time:");
sortByStartTime(tasks).forEach((t) => console.log(`  ${t.start}-${t.end} ${t.name} (${t.priority})`));

console.log("\nGrouped by priority:");
groupByPriority(tasks).forEach((group, priority) => {
  console.log(`  ${priority}: ${group.map((t) => t.name).join(", ")}`);
});

console.log("\nOverlapping tasks:");
findOverlaps(tasks).forEach(([a, b]) => console.log(`  ${a} <-> ${b}`));

console.log(`\nEstimated memory: ${estimateMemory(tasks)} bytes for ${tasks.length} tasks`);

console.log("\nComplexity (n = tasks, k = overlapping pairs):");
console.table({
  sortByStartTime: { time: "O(n log n)", space: "O(n)" },
  groupByPriority: { time: "O(n)", space: "O(n)" },
  findOverlaps: { time: "O(n log n + k)", space: "O(n + k)" },
  estimateMemory: { time: "O(n)", space: "O(n)" }
});
