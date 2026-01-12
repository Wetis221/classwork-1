import { useState } from "react";

function TodoForm({ onAdd }) {
  const [text, setText] = useState("");

  function addTask() {
    if (text.trim() === "") return;

    onAdd(text);
    setText("");
  }

  return (
    <div className="form">
      <input
        type="text"
        placeholder="Новая задача..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={addTask}>Добавить</button>
    </div>
  );
}

export default TodoForm;
