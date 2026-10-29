
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("\n=== Unit Converter ===");
console.log("1. Kilometers to Miles");
console.log("2. Miles to Kilometers");
console.log("3. Celsius to Fahrenheit");
console.log("4. Fahrenheit to Celsius");

rl.question("Choose an option (1-4): ", (choice) => {
  rl.question("Enter the value: ", (input) => {
    const value = Number(input);

    if (input.trim() === "" || !Number.isFinite(value)) {
      console.log("Invalid input. Please enter a number.");
    } else {
      switch (choice) {
        case "1":
          console.log(`Result: ${(value * 0.621371).toFixed(2)} miles`);
          break;
        case "2":
          console.log(`Result: ${(value / 0.621371).toFixed(2)} kilometers`);
          break;
        case "3":
          console.log(`Result: ${((value * 9 / 5) + 32).toFixed(2)} Fahrenheit`);
          break;
        case "4":
          console.log(`Result: ${((value - 32) * 5 / 9).toFixed(2)} Celsius`);
          break;
        default:
          console.log("Invalid option. Choose 1-4.");
      }
    }

    rl.close();
  });
});
