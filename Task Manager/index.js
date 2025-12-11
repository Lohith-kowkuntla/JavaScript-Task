
const TaskManager = (() => {

  let tasks = [];
  let currentId = 1;


  function addTask(title) {
    const newTask = {
      id: currentId++,
      title,
      completed: false
    };
    tasks.push(newTask);
    return newTask;
  }

  function removeTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    return tasks;
  }


  function searchTask(keyword) {
    return tasks.find(task =>
      task.title.toLowerCase().includes(keyword.toLowerCase())
    );
  }

  function countCompletedTasks() {
    return tasks.reduce((count, task) => {
      return task.completed ? count + 1 : count;
    }, 0);
  }

  function completeTask(id) {
    tasks = tasks.map(task =>
      task.id === id ? { ...task, completed: true } : task
    );
  }

 
  return {
    addTask,
    removeTask,
    searchTask,
    countCompletedTasks,
    completeTask,
    getTasks: () => tasks
  };

})();

TaskManager.addTask("Learn JavaScript");
TaskManager.addTask("Build CAPM App");
TaskManager.addTask("Practice Array Methods");

console.log(TaskManager.getTasks());

TaskManager.completeTask(1);

console.log("Completed =", TaskManager.countCompletedTasks());

console.log("Search =", TaskManager.searchTask("capm"));

TaskManager.removeTask(2);

console.log(TaskManager.getTasks());
