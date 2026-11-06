const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

console.log("\n=== GPA Calculator ===");
rl.question("How many courses? ", (n) => {
  const count = Number(n);
  if (!Number.isInteger(count) || count <= 0) {
    console.log("Invalid number.");
    return rl.close();
  }
  let total = 0, i = 1;
  const ask = () => {
    if (i > count) {
      console.log(`Your GPA is: ${(total / count).toFixed(2)}`);
      return rl.close();
    }
    rl.question(`Grade point for course ${i} (0-4): `, (g) => {
      const p = Number(g);
      if (g.trim() === "" || !Number.isFinite(p) || p < 0 || p > 4) {
        console.log("Invalid grade point, try again.");
      } else {
        total += p;
        i++;
      }
      ask();
    });
  };
  ask();
});