import { Link } from "react-router-dom";

export default function AdminSidebar() {
  return (
    <div
      style={{
        width: "250px",
        background: "#111",
        color: "#fff",
        padding: "20px",
      }}
    >
      <h2>Nairobi Admin</h2>

      <nav style={{ marginTop: "30px", display: "flex", flexDirection: "column", gap: "15px" }}>
        <Link to="/admin" style={{ color: "#fff" }}>Dashboard</Link>
        <Link to="/admin/products" style={{ color: "#fff" }}>Products</Link>
        <Link to="/admin/orders" style={{ color: "#fff" }}>Orders</Link>
        <Link to="/admin/users" style={{ color: "#fff" }}>Users</Link>
      </nav>
    </div>
  );
}