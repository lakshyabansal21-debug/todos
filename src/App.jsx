import { useState } from "react";

export default function App() {
  const [todos, setTodos] = useState([]);      // Stores the list of tasks
  const [input, setInput] = useState("");      // Stores what you type in the box
  const [editId, setEditId] = useState(null);  // Stores the ID of the task being edited

  // Adds a new task or saves an edited task
  const handleSave = () => {
    if (!input.trim()) return; // Don't add empty text

    if (editId !== null) {
      // If editing, update that specific task
      setTodos(todos.map(t => t.id === editId ? { ...t, text: input } : t));
      setEditId(null); // Reset edit state
    } else {
      // If not editing, add a brand new task (with a deleted/completed flag set to false)
      setTodos([...todos, { id: Date.now(), text: input, isDeleted: false }]);
    }
    setInput(""); // Clear the input box
  };

  // Marks a task as deleted to trigger the line-through CSS
  const handleDelete = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, isDeleted: true } : t));
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg font-sans">
      <h1 className="text-2xl font-bold text-center mb-4 text-indigo-600">Simple Todo</h1>
      
      {/* Input Field and Add/Update Button */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a task..."
          className="flex-1 border p-2 rounded-lg focus:outline-none focus:border-indigo-500"
        />
        <button onClick={handleSave} className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
          {editId !== null ? "Update" : "Add"}
        </button>
      </div>

      {/* The List of Tasks */}
      <ul className="space-y-2">
        {todos.map((todo) => (
          <li key={todo.id} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg border">
            
            {/* CSS checks if todo.isDeleted is true. If it is, it adds the line-through styling */}
            <span className={`text-gray-700 ${todo.isDeleted ? "line-through text-gray-400 italic" : ""}`}>
              {todo.text}
            </span>

            <div className="flex gap-2">
              {/* Edit Button (hidden or disabled if already deleted) */}
              {!todo.isDeleted && (
                <button 
                  onClick={() => { setInput(todo.text); setEditId(todo.id); }} 
                  className="text-amber-600 font-medium text-sm hover:underline"
                >
                  Edit
                </button>
              )}
              
              {/* Delete Button */}
              <button 
                onClick={() => handleDelete(todo.id)} 
                className="text-rose-600 font-medium text-sm hover:underline"
                disabled={todo.isDeleted}
              >
                {todo.isDeleted ? "Deleted" : "Delete"}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}