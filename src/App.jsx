import { useEffect, useMemo, useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import {
  createTodo,
  deleteTodo,
  fetchTodos,
  updateTodo
} from "./api/todos";

const App = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTodos = async () => {
    try {
      setError("");
      const data = await fetchTodos();
      setTodos(data);
    } catch {
      setError("Could not load tasks. Check server connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((todo) => todo.completed).length;
    return { total, completed };
  }, [todos]);

  const handleAdd = async (title) => {
    try {
      const newTodo = await createTodo(title);
      setTodos((current) => [newTodo, ...current]);
    } catch {
      setError("Could not add task.");
    }
  };

  const handleToggle = async (todo) => {
    try {
      const updated = await updateTodo(todo._id, { completed: !todo.completed });
      setTodos((current) =>
        current.map((item) => (item._id === updated._id ? updated : item))
      );
    } catch {
      setError("Could not update task.");
    }
  };

  const handleRename = async (id, title) => {
    try {
      const updated = await updateTodo(id, { title });
      setTodos((current) =>
        current.map((item) => (item._id === updated._id ? updated : item))
      );
    } catch {
      setError("Could not edit task.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTodo(id);
      setTodos((current) => current.filter((item) => item._id !== id));
    } catch {
      setError("Could not delete task.");
    }
  };

  return (
    <main className="page">
      <section className="todo-card">
        <header>
          <p className="kicker">MERN TODO</p>
          <h1>Minimal Task Board</h1>
          <p className="subtext">
            {stats.completed} of {stats.total} completed
          </p>
        </header>

        <TodoForm onAdd={handleAdd} />

        {error && <p className="error">{error}</p>}
        {loading ? (
          <p className="empty">Loading tasks...</p>
        ) : (
          <TodoList
            todos={todos}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onRename={handleRename}
          />
        )}
      </section>
    </main>
  );
};

export default App;
