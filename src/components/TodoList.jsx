import TodoItem from "./TodoItem";

function TodoList({ tasks, onDelete, onToggle }) {
  if (tasks.length === 0) {
    return <p className="empty">Пока задач нет</p>;
  }

  return (
    <ul className="list">
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </ul>
  );
}

export default TodoList;
