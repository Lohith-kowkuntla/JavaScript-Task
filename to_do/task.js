// tasks.js (in-memory DB + pure logic functions)

let tasks = [
  { id: 1, title: "Learn CAPM", done: false },
  { id: 2, title: "Practice JavaScript", done: false }
];

// READ all tasks
export function getTasks() {
  return tasks;
}

// CREATE new task
export function addTask(title) {
  const newTask = {
    id: tasks.length + 1,
    title,
    done: false
  };
  tasks.push(newTask);
  return newTask;
}

// UPDATE a task
export function updateTask(id, data) {
  const task = tasks.find(t => t.id === id);
  if (!task) return null;

  task.title = data.title ?? task.title;
  task.done = data.done ?? task.done;

  return task;
}

// DELETE a task
export function deleteTask(id) {
  const index = tasks.findIndex(t => t.id === id);
  if (index === -1) return false;

  tasks.splice(index, 1);
  return true;
}
