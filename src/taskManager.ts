import mongoose from "mongoose";
import { TaskModel, Task } from "./task"; // Import the model and the class

// Database Connection String
const MONGO_URI = "mongodb://localhost:27017/ToDoDB";

export async function connectodb() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Database connected successfully! 🟢");
  } catch (error) {
    console.error("Database connection error: 🔴", error);
  }
}

export async function disconnectdb() {
  try {
    await mongoose.disconnect();
    console.log("Database disconnected successfully! 🟢");
  } catch (error) {
    console.error("Database disconnection error: 🔴", error);
  }
}

// This class handles all interaction logic
export class TaskManager {
  // --- REFACTORING CRUD METHODS WILL GO HERE ---
  // Example: addTask, listTasks, completeTask, deleteTask

  public async addTask(title: string): Promise<Task | undefined> {
    console.log("--- 1. CREATING TASK ---");
    // This is the only line needed for creation, using the TaskModel
    const newTask = await TaskModel.create({ title });
    console.log(`Task saved: ID ${newTask._id} - "${newTask.title}"`);
    return newTask;
  }

  // Inside TaskManager class...
  public async listTasks(): Promise<void> {
    console.log("--- 2. LISTING TASKS ---");

    const tasks = await TaskModel.find();

    if (tasks.length === 0) {
      console.log("No tasks found. Your to-do list is empty! 📝");
    } else {
      console.log("\n-- Current To-Do List --");
      tasks.forEach((task) => {
        const status = task.completed ? "✅" : "❌";
        // We use task._id (MongoDB's ID) as the identifier
        console.log(`${status} [ID: ${task._id}] Title: "${task.title}"`);
      });
      console.log("------------------------\n");
    }
  }
  public async completeTask(id: string): Promise<void> {
    console.log("--- 3. COMPLETING TASK ---");
    const updatedTask = await TaskModel.findByIdAndUpdate(
      id,
      { completed: true },
      { new: true }
    );
    if (updatedTask) {
      console.log(`Task ID ${id} marked as completed! ✅`);
    } else {
      console.log(
        `Task ID ${id} not found. Please check the ID and try again. ❌`
      );
    }
  }

  public async deleteTask(id: string): Promise<void> {
    console.log("--- 4. DELETING TASK ---");
    const deletedTask = await TaskModel.findByIdAndDelete(id);
    if (deletedTask) {
      console.log(`Task ID ${id} deleted successfully! 🗑️`);
    } else {
      console.log(
        `Task ID ${id} not found. Please check the ID and try again. ❌`
      );
    }
  }
}
