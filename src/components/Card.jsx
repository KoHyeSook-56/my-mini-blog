export default function Card({ children, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "16px",
        marginBottom: "12px",
        cursor: onClick ? "pointer" : "default",
        background: "#fff",
      }}
    >
      {children}
    </div>
  );
}
