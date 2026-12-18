import { useState } from "react";

function App() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);

  function inputChange(event) {
    setText(event.target.value);
  }
  const handleSubmit = (event) => {
    event.preventDefault();
    if (text.trim() === "") return;
    const newTodos = [...todos, text.trim()];
    setTodos(newTodos);
    setText("");
    localStorage("todos", JSON.stringify(newTodos));
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="할일을 입력하세요."
          onChange={inputChange}
          value={text}
        />
        <button>add</button>
      </form>
      <ul>
        {todos.map((todo, index) => (
          <li key={index}>{todo}</li>
        ))}
      </ul>
    </>
  );
}

export default App;
