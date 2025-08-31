export default function ToggleButton({
  isActive,
  label,
  onClick,
  activeColor,
}) {
  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: isActive ? activeColor : "#f0f0f0",
        color: isActive ? "#fff" : "#000",
        margin: "0 5px",
        padding: "6px 12px",
        border: "none",
        borderRadius: "4px",
        cursor: "pointer",
      }}
    >
      {label}
    </button>
  );
}
