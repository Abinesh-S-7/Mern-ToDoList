import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  // Fetch Todos
  const fetchTodos = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/todos");
      setTodos(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // Add Todo
  const addTodo = async () => {

    if (!text.trim()) return;

    try {
      await axios.post("http://localhost:5000/api/todos", {
        text,
      });

      setText("");
      fetchTodos();

    } catch (err) {
      console.log(err);
    }
  };

  // Delete Todo
  const deleteTodo = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/todos/${id}`);
      fetchTodos();
    } catch (err) {
      console.log(err);
    }
  };

  // Toggle Complete
  const toggleTodo = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/todos/${id}`);
      fetchTodos();
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="container">

      <h1>MERN To-Do App</h1>

      <div className="input-section">

        <input
          type="text"
          placeholder="Enter task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button onClick={addTodo}>
          Add
        </button>

      </div>

      <div className="todo-list">

        {todos.map((todo) => (

          <div className="todo-card" key={todo._id}>

            <span
              className={todo.completed ? "completed" : ""}
              onClick={() => toggleTodo(todo._id)}
            >
              {todo.text}
            </span>

            <button
              className="delete-btn"
              onClick={() => deleteTodo(todo._id)}
            >
              Delete
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default App;