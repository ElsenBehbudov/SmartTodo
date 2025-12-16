import "./modal.css"
export default function Modal({ onCancel, onConfirm }) {
  return (
    <div className="overlay">
      <div className="modal">
        <p>Bunu silməyə əminsiniz?</p>
        <button onClick={onCancel}>Xeyr</button>
        <button onClick={onConfirm}>Bəli</button>
      </div>
    </div>
  );
}
