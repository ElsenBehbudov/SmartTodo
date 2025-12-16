import Item from "./Item";
import "./list.css"
export default function List({ todos, onEdit, onDelete }) {
  return (
    <ul>
      {todos.map(todo => (
        <Item
          key={todo.id}
          todo={todo}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
