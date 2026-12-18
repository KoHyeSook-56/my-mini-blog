export default function TextArea({ label, value, onChange, placeholder, error }) {
  return (
    <div style={{ marginBottom: "12px" }}>
      {label && <label style={{ display: "block", fontWeight: "bold", marginBottom: "4px" }}>{label}</label>}
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={5}
        style={{ width: "100%", padding: "8px", border: "1px solid #ccc", borderRadius: "4px" }}
      />
      {error && <p style={{ color: "red", fontSize: "12px", marginTop: "4px" }}>{error}</p>}
    </div>
  );
}
