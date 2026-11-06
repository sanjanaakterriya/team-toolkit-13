const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const todos = [];

function showMenu() {
  console.log("\n=== To-Do List ===");
  console.log("1. Add task");
  console.log("2. View tasks");
  console.log("3. Remove task");
  console.log("4. Exit");

  rl.question("Choose an option (1-4): ", (choice) => {
    switch (choice) {
      case "1":
        rl.question("Enter task: ", (task) => {
          if (task.trim() === "") {
            console.log("Task cannot be empty.");
          } else {
            todos.push(task.trim());
            console.log("Task added.");
          }
          showMenu();
        });
        break;
      case "2":
        if (todos.length === 0) {
          console.log("No tasks yet.");
        } else {
          todos.forEach((t, i) => console.log(`${i + 1}. ${t}`));
        }
        showMenu();
        break;
      case "3":
        rl.question("Task number to remove: ", (num) => {
          const index = Number(num) - 1;
          if (Number.isInteger(index) && index >= 0 && index < todos.length) {
            console.log(`Removed: ${todos.splice(index, 1)[0]}`);
          } else {
            console.log("Invalid task number.");
          }
          showMenu();
        });
        break;
      case "4":
        console.log("Goodbye!");
        rl.close();
        break;
      default:
        console.log("Invalid option.");
        showMenu();
    }
  });
}

showMenu();