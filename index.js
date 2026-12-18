const defaultTasks = [
  "Сделать проектную работу",
  "Полить цветы",
  "Пройти туториал по Реакту",
  "Сделать фронт для своего проекта",
  "Прогуляться по улице в солнечный день",
  "Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");
const template = document.querySelector("#to-do__item-template");
const storageKey = "tasks";

function loadTasks() {
  const savedTasks = localStorage.getItem(storageKey);

  if (savedTasks !== null) {
    try {
      const tasks = JSON.parse(savedTasks);
      if (Array.isArray(tasks) && tasks.every((task) => typeof task === "string" && task.trim() !== "")) {
        return tasks;
      }
    } catch {
      // Если JSON повреждён, восстановим начальный список.
    }
  }

  saveTasks(defaultTasks);
  return defaultTasks;
}

function getTasksFromDOM() {
  const itemsNamesElements = listElement.querySelectorAll(".to-do__item-text");
  const tasks = [];

  itemsNamesElements.forEach((element) => {
    tasks.push(element.textContent);
  });

  return tasks;
}

function saveTasks(tasks) {
  localStorage.setItem(storageKey, JSON.stringify(tasks));
}

function updateTasks() {
  saveTasks(getTasksFromDOM());
}

function createItem(item) {
  const clone = template.content.querySelector(".to-do__item").cloneNode(true);
  const textElement = clone.querySelector(".to-do__item-text");
  const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
  const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
  const editButton = clone.querySelector(".to-do__item-button_type_edit");

  let previousText = item;
  textElement.textContent = item;

  deleteButton.addEventListener("click", () => {
    clone.remove();
    updateTasks();
  });

  duplicateButton.addEventListener("click", () => {
    const itemName = textElement.textContent;
    const newItem = createItem(itemName);
    listElement.prepend(newItem);
    updateTasks();
  });

  editButton.addEventListener("click", () => {
    textElement.setAttribute("contenteditable", "true");
    textElement.focus();
  });

  textElement.addEventListener("blur", () => {
    textElement.setAttribute("contenteditable", "false");
    const newText = textElement.textContent.trim();
    textElement.textContent = newText || previousText;
    previousText = textElement.textContent;
    updateTasks();
  });

  return clone;
}

function handleFormSubmit(event) {
  event.preventDefault();
  const taskName = inputElement.value.trim();

  if (!taskName) {
    return;
  }

  listElement.prepend(createItem(taskName));
  updateTasks();
  formElement.reset();
}

formElement.addEventListener("submit", handleFormSubmit);

const items = loadTasks();
items.forEach((item) => {
  listElement.append(createItem(item));
});