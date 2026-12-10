// 입력창과 state 연결: 타이핑한 글자가 state에 들어가게 해요.
// 확인 방법: console.log로 찍어봤을 때 글자가 찍히면 성공이에요.

import { useState } from "react";

function App() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);
  //console.log(text);
  function inputChange(event) {
    setText(event.target.value);
  }
  const onClick = () => {
    setText(...todos, text);
    setTodos(...todos, todos);
  };
  return (
    <div>
      <input placeholder="할일을 입력하세요" onChange={inputChange} />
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
