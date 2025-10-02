
import React, { useState } from "react";
import "./App.css";

function App() {
  const [data, setData] = useState("");   // for input
  const [list, setList] = useState([]);   // for tasks

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!data.trim()) return;
    setList([...list, data]);  // add new task to list
    setData("");               // clear input
  };

  const handleDelete = (index) => {
    setList(list.filter((_, i) => i !== index));
  };

  return (
    <div className="outerDiv">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={data}
          onChange={(e) => setData(e.target.value)}
          placeholder="Enter task"
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {list.map((item, index) => (
          <li key={index}>
            {item}
            <button onClick={() => handleDelete(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
