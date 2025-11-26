import { useState } from 'react';
import { Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

// 6. Pass the deleteTodo function as a prop to the TodoList component
function TodoList({ todo, deleteTodo }) {
  return (
    <ul>
      {todo.map((todoText, index) => {
        return (
          <li key={index} className="d-flex align-items-center mb-2">
            {/* Display the todo text */}
            <span>{todoText}</span> 
            
            {/* 1. Add a new Button component with the "danger" variant */}
            {/* 2. Use an arrow function as the onClick event handler for the delete button, which calls deleteTodo and passes the current index */}
            <Button 
              variant="danger" 
              className="ms-3" 
              onClick={() => deleteTodo(index)} // Calls the deleteTodo function with the item's index
            >
              Delete
            </Button>
          </li>
        );
      })}
    </ul>
  );
}

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  function addTodo() {
    if (newTodo.trim()) { // Basic validation to prevent adding empty todos
      setTodos([...todos, newTodo.trim()]);
      setNewTodo("");
    }
  }

  // 3. Create a deleteTodo function that takes an index as its parameter.
  const deleteTodo = (indexToDelete) => {
    // 4. Utilize the filter method in the deleteTodo function to create a new array without the todo at the specified index.
    const updatedTodos = todos.filter((_, index) => index !== indexToDelete);
    
    // 5. Update the todos state with the filtered array.
    setTodos(updatedTodos);
  };

  return (
    <div className="m-3">
      <input 
        type="text"
        value={newTodo}
        onChange={(event) => setNewTodo(event.target.value)}
      />
      <Button variant="primary" className="ms-3" onClick={addTodo}>
        Add
      </Button>
      {/* 6. Pass the deleteTodo function as a prop to the TodoList component */}
      <TodoList todo={todos} deleteTodo={deleteTodo} />
    </div>
  );
}

export default App;
