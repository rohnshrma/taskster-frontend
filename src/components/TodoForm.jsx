import { useState } from "react";

const TodoForm = ({ onAdd }) => {
  const [title, setTitle] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    const value = title.trim();
    if (!value) return;

    await onAdd(value);
    setTitle("");
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Add a task"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        maxLength={120}
      />
      <button type="submit">Add</button>
    </form>
  );
};

export default TodoForm;
