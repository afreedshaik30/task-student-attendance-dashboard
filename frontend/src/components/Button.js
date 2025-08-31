export default function Button({
  children,
  onClick,
  color = "#007BFF",
  type = "button",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      style={{
        backgroundColor: color,
        color: "white",
        padding: "8px 14px",
        margin: "6px",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "14px",
      }}
    >
      {children}
    </button>
  );
}
