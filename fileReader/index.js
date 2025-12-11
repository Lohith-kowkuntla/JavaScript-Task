import { readFile, writeFile } from "fs/promises";
import { fileURLToPath } from "url";
import { dirname, join } from "path";


const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

//  file path
const filePath = join(__dirname, "exmple.json");

async function updateTasks() {
  try {

    const data = await readFile(filePath, "utf8");

    
    let tasks = JSON.parse(data);

  
    const newTask = {
      id: tasks.length + 1,
      title: "Study SAP CAPM Event Handlers",
      done: false
    };

    tasks.push(newTask);

    
    await writeFile(filePath, JSON.stringify(tasks, null, 2));

    console.log("Updated tasks:", tasks);

  } catch (err) {
    console.error("Error:", err);
  }
}

updateTasks();
