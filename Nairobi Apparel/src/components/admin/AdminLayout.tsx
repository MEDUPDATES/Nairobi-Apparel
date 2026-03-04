import { ReactNode } from "react";
import AdminSidebar from "../../components/admin/AdminSidebar";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <AdminSidebar />
      <div style={{ flex: 1, padding: "30px", background: "#f5f5f5" }}>
        {children}
      </div>
    </div>
  );
}