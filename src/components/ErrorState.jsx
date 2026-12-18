export default function ErrorState({ message = "문제가 발생했습니다." }) {
  return <div style={{ color: "red", padding: "20px", border: "1px solid red", borderRadius: "8px" }}>⚠️ {message}</div>;
}
