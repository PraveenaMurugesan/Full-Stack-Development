(function () {
  "use strict";

  var STORAGE_KEY = "todo.tasks.v1";
  var CIRCUMFERENCE = 163.36; // 2 * PI * r (r = 26)

  var tasks = [];
  var filter = "all";
  var storageWorks = true;

  var form = document.getElementById("task-form");
  var input = document.getElementById("task-input");
  var msg = document.getElementById("form-msg");
  var list = document.getElementById("task-list");
  var emptyEl = document.getElementById("empty");
  var counter = document.getElementById("counter");
  var clearBtn = document.getElementById("clear-done");
  var note = document.getElementById("storage-note");
  var ringBar = document.getElementById("ring-bar");
  var ringLabel = document.getElementById("ring-label");
  var ring = document.getElementById("ring");
  var filterBtns = document.querySelectorAll(".filter");

  /* ---------- Storage (safe against missing or corrupted data) ---------- */

  function isValidTask(t) {
    return t !== null &&
      typeof t === "object" &&
      typeof t.id === "string" &&
      typeof t.text === "string" &&
      t.text.trim() !== "" &&
      typeof t.done === "boolean";
  }

  function loadTasks() {
    var raw = null;
    try {
      raw = window.localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      storageWorks = false;
      showNote("Your browser is blocking storage, so tasks will not be saved after you close this page.");
      return [];
    }
    if (raw === null) return [];

    try {
      var data = JSON.parse(raw);
      if (!Array.isArray(data)) throw new Error("Saved data is not a list");
      var clean = data.filter(isValidTask).map(function (t) {
        return { id: t.id, text: t.text, done: t.done };
      });
      if (clean.length !== data.length) {
        showNote("Some saved tasks were damaged and have been skipped.");
      }
      return clean;
    } catch (e) {
      showNote("Saved tasks could not be read, so the list was reset.");
      return [];
    }
  }

  function saveTasks() {
    if (!storageWorks) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (e) {
      storageWorks = false;
      showNote("Could not save your tasks. Storage may be full or blocked.");
    }
  }

  function showNote(text) {
    note.textContent = text;
    note.hidden = false;
  }

  /* ---------- Helpers ---------- */

  function makeId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function remainingCount() {
    return tasks.filter(function (t) { return !t.done; }).length;
  }

  function visibleTasks() {
    if (filter === "active") return tasks.filter(function (t) { return !t.done; });
    if (filter === "done") return tasks.filter(function (t) { return t.done; });
    return tasks;
  }

  function setMessage(text, invalid) {
    msg.textContent = text;
    input.classList.toggle("is-invalid", !!invalid);
  }

  /* ---------- Actions ---------- */

  function addTask(text) {
    tasks.unshift({ id: makeId(), text: text, done: false });
    saveTasks();
    render();
  }

  function toggleTask(id) {
    tasks.forEach(function (t) {
      if (t.id === id) t.done = !t.done;
    });
    saveTasks();
    render();
  }

  function deleteTask(id) {
    tasks = tasks.filter(function (t) { return t.id !== id; });
    saveTasks();
    render();
  }

  function clearCompleted() {
    tasks = tasks.filter(function (t) { return !t.done; });
    saveTasks();
    render();
  }

  /* ---------- Rendering (user text is always set with textContent) ---------- */

  function buildItem(task) {
    var li = document.createElement("li");
    li.className = "task" + (task.done ? " is-done" : "");

    var label = document.createElement("label");

    var box = document.createElement("input");
    box.type = "checkbox";
    box.checked = task.done;
    box.addEventListener("change", function () { toggleTask(task.id); });

    var text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;

    label.appendChild(box);
    label.appendChild(text);

    var del = document.createElement("button");
    del.type = "button";
    del.className = "btn-delete";
    del.textContent = "\u00D7";
    del.setAttribute("aria-label", "Delete task: " + task.text);
    del.addEventListener("click", function () { deleteTask(task.id); });

    li.appendChild(label);
    li.appendChild(del);
    return li;
  }

  function render() {
    var shown = visibleTasks();

    list.textContent = "";
    shown.forEach(function (t) { list.appendChild(buildItem(t)); });

    // empty state
    if (shown.length === 0) {
      var emptyText = "Nothing here yet. Add your first task above.";
      if (tasks.length > 0 && filter === "active") emptyText = "No active tasks. Nice work!";
      if (tasks.length > 0 && filter === "done") emptyText = "No completed tasks yet.";
      emptyEl.textContent = emptyText;
      emptyEl.hidden = false;
    } else {
      emptyEl.hidden = true;
    }

    // counter is always recalculated from the data, never kept as a separate number
    var left = remainingCount();
    var total = tasks.length;
    var done = total - left;

    if (total === 0) {
      counter.textContent = "No tasks yet";
    } else if (left === 0) {
      counter.textContent = "All tasks completed";
    } else {
      counter.textContent = left + (left === 1 ? " task remaining" : " tasks remaining");
    }

    clearBtn.disabled = done === 0;

    // progress ring
    var pct = total === 0 ? 0 : Math.round((done / total) * 100);
    ringBar.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - pct / 100));
    ringLabel.textContent = pct + "%";
    ring.setAttribute("aria-label", pct + "% of tasks completed");
  }

  /* ---------- Events ---------- */

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var value = input.value.trim();

    if (value === "") {
      setMessage("Enter a task before adding it.", true);
      input.focus();
      return;
    }

    addTask(value);
    input.value = "";
    setMessage("", false);
    input.focus();
  });

  input.addEventListener("input", function () {
    if (msg.textContent) setMessage("", false);
  });

  clearBtn.addEventListener("click", clearCompleted);

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filter = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      render();
    });
  });

  // keep several open tabs in sync
  window.addEventListener("storage", function (e) {
    if (e.key === STORAGE_KEY) {
      tasks = loadTasks();
      render();
    }
  });

  /* ---------- Start ---------- */

  document.getElementById("today").textContent = new Date().toLocaleDateString(undefined, {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  });

  tasks = loadTasks();
  render();
})();
