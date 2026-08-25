import { useState } from "react";
import TodoForm from "./TodoForm";
import TodoItem from "./TodoItem";

function TodoApp() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  const addTask = (title) => {
    const newTask = {
      id: Date.now(),
      title: title,
      completed: false,
      dueDate: "",
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  const toggleTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "pending") {
      return !task.completed;
    }

    if (filter === "completed") {
      return task.completed;
    }

    return true;
  });

  return (
    <div className="todo-container">

      {/* Statistics */}
      <div className="stats">
        <div className="stat-card active">
          <div className="stat-number">{tasks.length}</div>
          <div className="stat-label">All</div>
        </div>

        <div className="stat-card">
          <div className="stat-number">
            {tasks.filter((task) => !task.completed).length}
          </div>
          <div className="stat-label">Pending</div>
        </div>

        <div className="stat-card">
          <div className="stat-number">
            {tasks.filter((task) => task.completed).length}
          </div>
          <div className="stat-label">Completed</div>
        </div>
      </div>

      {/* Add Task */}
      <TodoForm onAdd={addTask} />

      {/* Filters */}
      <div className="task-filters">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          All
        </button>

        <button
          className={filter === "pending" ? "active" : ""}
          onClick={() => setFilter("pending")}
        >
          Pending
        </button>

        <button
          className={filter === "completed" ? "active" : ""}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
      </div>

      {/* Task Count */}
      <div className="task-count">
        {filteredTasks.length} tasks
      </div>

      {/* Tasks */}
      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <p className="empty-message">No tasks yet.</p>
        ) : (
          filteredTasks.map((task) => (
            <TodoItem
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          ))
        )}
      </div>

    </div>
  );
}

export default TodoApp;