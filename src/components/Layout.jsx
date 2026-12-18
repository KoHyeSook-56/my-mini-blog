import { Link } from 'react-router-dom';

export default function Layout({ children }) {
  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px", fontFamily: "sans-serif" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #eee", paddingBottom: "12px", marginBottom: "20px" }}>
        <Link to="/" style={{ textDecoration: "none", fontSize: "20px", fontWeight: "bold", color: "#111" }}>📝 미니 블로그</Link>
        <nav style={{ display: "flex", gap: "12px" }}>
          <Link to="/posts">글 목록</Link>
          <Link to="/posts/new">글 쓰기</Link>
        </nav>
      </header>
      <main>{children}</main>
    </div>
  );
}
