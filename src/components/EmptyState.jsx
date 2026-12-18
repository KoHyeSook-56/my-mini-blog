export default function EmptyState({ message = "등록된 글이 없습니다." }) {
  return <div style={{ textAlign: "center", padding: "40px", color: "#888" }}>📭 {message}</div>;
}
