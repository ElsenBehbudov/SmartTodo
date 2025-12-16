import { useState } from "react";
import Input from "./components/Input";
import List from "./components/List";
import Massage from "./components/Massage";
import Modal from "./components/Modal";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [editId, setEditId] = useState(null);

  const [toast, setToast] = useState(null);
  const [modalId, setModalId] = useState(null);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };


  const handleSave = () => {
    if (!inputValue.trim()) return;

    if (editId) {
      setTodos(todos.map(todo =>
        todo.id === editId ? { ...todo, text: inputValue } : todo
      ));
      showToast("Tapşiriq yeniləndi");
      setEditId(null);
    } else {
      setTodos([...todos, { id: Date.now(), text: inputValue }]);
      showToast("Tapşiriq elave edildi");
    }

    setInputValue("");
  };

 
  const handleEdit = (todo) => {
    setInputValue(todo.text);
    setEditId(todo.id);
  };

  
  const confirmDelete = () => {
    setTodos(todos.filter(todo => todo.id !== modalId));
    showToast("Tapşiriq silindi");
    setModalId(null);
  };

  return (
    <div className="app">
      <h1>📝 Todo App</h1>

      <Input
        value={inputValue}
        onChange={setInputValue}
        onSave={handleSave}
        isEditing={!!editId}
      />

      <List
        todos={todos}
        onEdit={handleEdit}
        onDelete={(id) => setModalId(id)}
      />

      {toast && <Massage message={toast} />}

      {modalId && (
        <Modal
          onCancel={() => setModalId(null)}
          onConfirm={confirmDelete}
        />
      )}
    </div>
  );
}
