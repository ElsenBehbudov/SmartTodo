export default function Item({ todo, onEdit, onDelete }) {
  return (
    <li>
      <span>{todo.text}</span>
      <button onClick={() => onEdit(todo)}>Edit</button>
      <button onClick={() => onDelete(todo.id)}>Sil</button>
    </li>
  );
}
