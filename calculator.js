
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("\n=== Simple Calculator ===");
console.log("1. Addition (+)");
console.log("2. Subtraction (-)");
console.log("3. Multiplication (*)");
console.log("4. Division (/)");

rl.question("Choose an option (1-4): ", (choice) => {
  rl.question("Enter first number: ", (num1) => {
    rl.question("Enter second number: ", (num2) => {
      const a = Number(num1);
      const b = Number(num2);
      let result;

      if (num1.trim() === "" || num2.trim() === "" ||
          !Number.isFinite(a) || !Number.isFinite(b)) {
        console.log("Error: Please enter valid numbers.");
      } else {
        switch (choice) {
          case "1":
            result = a + b;
            break;
          case "2":
            result = a - b;
            break;
          case "3":
            result = a * b;
            break;
          case "4":
            if (b === 0) {
              console.log("Error: Cannot divide by zero.");
              rl.close();
              return;
            }
            result = a / b;
            break;
          default:
            console.log("Invalid option.");
            rl.close();
            return;
        }

        console.log("Result:", result);
      }

      rl.close();
    });
  });
});
