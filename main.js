const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// استرجاع المهام من localStorage عند فتح الصفحة
window.onload = () => {
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  savedTasks.forEach((task) => {
    createTask(task.text, task.done);
  });
};

// إضافة مهمة جديدة
function addTask() {
  const text = taskInput.value;
  if (!text) return;
  createTask(text);
  saveTasks();
  taskInput.value = "";
}

// إنشاء عنصر li للمهمة
function createTask(text, done = false) {
  const li = document.createElement("li");
  li.textContent = text;

  if (done) {
    li.classList.add("done");
  }

  // لما تدوس على المهمة تتعلم إنها خلصت
  li.onclick = () => {
    li.classList.toggle("done");
    saveTasks();
  };

  // زرار الحذف
  const delBtn = document.createElement("button");
  delBtn.textContent = "X";
  delBtn.onclick = (e) => {
    e.stopPropagation(); // عشان مايفعلش حدث click بتاع li
    li.remove();
    saveTasks();
  };

  li.appendChild(delBtn);
  taskList.appendChild(li);
}

// حفظ المهام في localStorage
function saveTasks() {
  const tasks = Array.from(taskList.querySelectorAll("li")).map((li) => {
    return {
      text: li.firstChild.textContent,
      done: li.classList.contains("done"),
    };
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
