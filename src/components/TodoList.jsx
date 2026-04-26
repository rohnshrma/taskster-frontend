import TodoItem from "./TodoItem";

const TodoList = ({ todos, onToggle, onDelete, onRename }) => {
  if (!todos.length) {
    return <p className="empty">No tasks yet. Keep it simple and start with one.</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo._id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onRename={onRename}
        />
      ))}
    </ul>
  );
};

export default TodoList;
