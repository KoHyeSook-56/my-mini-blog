export default function Button({ children, onClick, type = "button", disabled = false, variant = "primary" }) {
  const styles = {
    primary: { background: "#2563eb", color: "#fff" },
    danger: { background: "#dc2626", color: "#fff" },
    secondary: { background: "#e5e7eb", color: "#111" },
  };
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: "8px 16px",
        border: "none",
        borderRadius: "6px",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.6 : 1,
        ...styles[variant],
      }}
    >
      {children}
    </button>
  );
}
