import "./massage.css"
export default function Massage({ message }) {
  return (
    <div className="toast">
      {message}
    </div>
  );
}
