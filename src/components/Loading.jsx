export default function Loading({ message = "불러오는 중입니다..." }) {
  return <div style={{ textAlign: "center", padding: "40px", color: "#666" }}>⏳ {message}</div>;
}
