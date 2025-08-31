export default function ToggleButton({ isActive, label, onClick, className }) {
  return (
    <button
      className={`${className || ""} ${isActive ? "active" : ""} toggle-btn`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}
