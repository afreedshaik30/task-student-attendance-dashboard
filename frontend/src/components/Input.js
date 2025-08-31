export default function Input({
  type = "text",
  value,
  onChange,
  placeholder,
  required = false,
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      style={{
        padding: "8px 12px",
        margin: "6px 0",
        border: "1px solid #ccc",
        borderRadius: "4px",
        width: "100%",
      }}
    />
  );
}
