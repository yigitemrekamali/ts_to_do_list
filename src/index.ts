import { TaskManager, connectodb, disconnectdb } from "./taskManager";
import * as readline from "node:readline/promises";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function getPrompt(query: string): Promise<string> {
  const answer = await rl.question(query);
  return answer.trim();
}

async function startCLI() {
  await connectodb();
  const manager = new TaskManager();
  while (true) {
    console.log("\n--- To-Do List Manager ---");
    console.log("1. Add Task");
    console.log("2. List Tasks");
    console.log("3. Complete Task");
    console.log("4. Delete Task");
    console.log("5. Exit");
    const choice = await getPrompt("Choose an option (1-5): ");

    switch (choice) {
      case "1":
        const title = await getPrompt("Enter task title: ");
        await manager.addTask(title);
        break;
      case "2":
        await manager.listTasks();
        break;
      case "3":
        const completeId = await getPrompt("Enter task ID to complete: ");
        await manager.completeTask(completeId);
        break;
      case "4":
        const deleteId = await getPrompt("Enter task ID to delete: ");
        await manager.deleteTask(deleteId);
        break;
      case "5":
        console.log("Exiting... Goodbye!");
        await disconnectdb();
        rl.close();
        return;
      default:
        console.log("Invalid choice. Please select a valid option.");
    }
  }
  rl.close();
}

startCLI();
