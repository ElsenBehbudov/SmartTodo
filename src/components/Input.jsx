import "./input.css"
export default function Input({ value, onChange, onSave, isEditing }) {
  return (
    <div>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Tapşiriq yazin..."
      />
      <button onClick={onSave}>
        {isEditing ? "Yadda saxla" : "Əlavə et"}
      </button>
    </div>
  );
}
