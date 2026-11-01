
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function showMenu() {
  console.log("\n=== Library Management System ===");
  console.log("1. Search Books");
  console.log("2. Issue Books");
  console.log("3. Return Books");
  console.log("4. Manage Library Members");
  console.log("5. Unit Converter");
  console.log("0. Exit");

  rl.question("Choose an option: ", (choice) => {
    switch (choice.trim()) {
      case "1":
        console.log("Search Books selected.");
        showMenu();
        break;
      case "2":
        console.log("Issue Books selected.");
        showMenu();
        break;
      case "3":
        console.log("Return Books selected.");
        showMenu();
        break;
      case "4":
        console.log("Manage Library Members selected.");
        showMenu();
        break;
      case "5":
        console.log("Unit Converter selected.");
        showMenu();
        break;
      case "0":
        console.log("Thank you for using the system!");
        rl.close();
        break;
      default:
        console.log("Invalid option. Please try again.");
        showMenu();
    }
  });
}

showMenu();
