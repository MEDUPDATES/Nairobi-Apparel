import AdminLayout from "../../components/admin/AdminLayout";
import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    users: 0,
    products: 0,
    orders: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      const res = await axios.get("/admin/stats");
      setStats(res.data);
    };

    fetchStats();
  }, []);

  return (
    <AdminLayout>
      <h1>Admin Dashboard</h1>

      <div style={{ display: "flex", gap: "20px", marginTop: "30px" }}>
        <Card title="Users" value={stats.users} />
        <Card title="Products" value={stats.products} />
        <Card title="Orders" value={stats.orders} />
      </div>
    </AdminLayout>
  );
}

function Card({ title, value }: { title: string; value: number }) {
  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
        width: "200px",
      }}
    >
      <h3>{title}</h3>
      <p style={{ fontSize: "24px", fontWeight: "bold" }}>{value}</p>
    </div>
  );
}