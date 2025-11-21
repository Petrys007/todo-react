import React, { useState, useEffect } from "react";

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [inputValue, setInputValue] = useState("");
  const [filter, setFilter] = useState("all"); // all, active, completed
  const [sort, setSort] = useState("date");   // date или alphabet

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask() {
    if (inputValue.trim() === "") return;

    const newTask = { id: Date.now(), text: inputValue, completed: false };
    setTasks([...tasks, newTask]);
    setInputValue("");
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function toggleCompleted(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  // Фильтруем задачи
  const filteredTasks = tasks.filter((task) => {
    if (filter === "all") return true;
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  // Сортируем задачи
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sort === "date") return a.id - b.id;
    if (sort === "alphabet") return a.text.localeCompare(b.text);
    return 0;
  });

  return (
    <div style={{ width: "360px", margin: "50px auto", textAlign: "center" }}>
      <h1>To-Do List (React)</h1>

      <input
        type="text"
        placeholder="Новая задача"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        style={{ padding: "8px", width: "70%", fontSize: "16px" }}
      />
      <button
        onClick={addTask}
        style={{
          padding: "8px 12px",
          marginLeft: "10px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Добавить
      </button>

      {/* Фильтры */}
      <div style={{ margin: "15px 0" }}>
        <span>Фильтр: </span>
        <button
          onClick={() => setFilter("all")}
          style={{
            background: filter === "all" ? "#4CAF50" : "#e0e0e0",
            color: filter === "all" ? "white" : "black",
            marginRight: "5px",
            padding: "5px 10px",
            cursor: "pointer",
            border: "none",
            borderRadius: "4px",
          }}
        >
          Все
        </button>
        <button
          onClick={() => setFilter("active")}
          style={{
            background: filter === "active" ? "#4CAF50" : "#e0e0e0",
            color: filter === "active" ? "white" : "black",
            marginRight: "5px",
            padding: "5px 10px",
            cursor: "pointer",
            border: "none",
            borderRadius: "4px",
          }}
        >
          Не выполненные
        </button>
        <button
          onClick={() => setFilter("completed")}
          style={{
            background: filter === "completed" ? "#4CAF50" : "#e0e0e0",
            color: filter === "completed" ? "white" : "black",
            padding: "5px 10px",
            cursor: "pointer",
            border: "none",
            borderRadius: "4px",
          }}
        >
          Выполненные
        </button>
      </div>

      {/* Сортировка */}
      <div style={{ margin: "15px 0" }}>
        <span>Сортировка: </span>
        <button
          onClick={() => setSort("date")}
          style={{
            background: sort === "date" ? "#2196F3" : "#e0e0e0",
            color: sort === "date" ? "white" : "black",
            marginRight: "5px",
            padding: "5px 10px",
            cursor: "pointer",
            border: "none",
            borderRadius: "4px",
          }}
        >
          По дате
        </button>
        <button
          onClick={() => setSort("alphabet")}
          style={{
            background: sort === "alphabet" ? "#2196F3" : "#e0e0e0",
            color: sort === "alphabet" ? "white" : "black",
            padding: "5px 10px",
            cursor: "pointer",
            border: "none",
            borderRadius: "4px",
          }}
        >
          По алфавиту
        </button>
      </div>

      {/* Список задач */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {sortedTasks.map((task) => (
          <li
            key={task.id}
            style={{
              marginTop: "10px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              background: "#e5e5e5",
              padding: "8px",
              borderRadius: "6px",
              fontSize: "16px",
              textDecoration: task.completed ? "line-through" : "none",
              opacity: task.completed ? 0.6 : 1,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleCompleted(task.id)}
              />
              {task.text}
            </div>
            <button
              onClick={() => deleteTask(task.id)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                borderRadius: "4px",
                padding: "4px 8px",
                cursor: "pointer",
              }}
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
