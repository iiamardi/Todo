import { useState } from "react"
import './App.css';

function generateId() {
  return Math.floor(Math.random() * 10);
}

const App = () => {
    const [todos, setTodos] = useState([]);
    const [input, setInput] = useState('');

    const controllInput = (e) => {
        setInput(e.target.value)
    }

    const addTodo = () => {
        if (input !== '') {
            setTodos([...todos, {id: generateId(), title: input}]);
            setInput('')
        }
    }

    const deleteTodo = (id) => {
        setTodos(todos => todos.filter(t => t.id !== id));
    } 

  return (
    <div className="container">
        <input type="text" onChange={controllInput} value={input}/>
        <button onClick={addTodo}>Add</button>
        <br />

        {todos && todos.map(todo => (
            <li key={todo.id} className="todo">{todo.title} <button onClick={() => deleteTodo(todo.id)} className="close">X</button></li>
        ))}
    </div>
  )
}

export default App