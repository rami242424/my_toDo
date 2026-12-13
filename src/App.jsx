import { useState } from "react";

function App() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);

  function inputChange(event) {
    setText(event.target.value);
  }
  const onClick = () => {
    const newTodos = [...todos, text];
    setTodos(newTodos);
    setText("");
  };

  return (
    <div>
      <input
        placeholder="할일을 입력하세요"
        onChange={inputChange}
        value={text}
      />
      <button onClick={onClick}>add</button>
      <ul>
        {todos.map((todo, index) => (
          <li key={index}>{todo}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
