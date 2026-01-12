function TodoItem({ task, onDelete, onToggle }) {
    return (
      <li className="task">
        <span
          className={task.done ? "text done" : "text"}
          onClick={() => onToggle(task.id)}
        >
          {task.text}
        </span>
  
        <button
          className="delete_btn"
          onClick={() => onDelete(task.id)}
        >
          x
        </button>
      </li>
    );
  }
  
  export default TodoItem;
  