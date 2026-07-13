import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import AdminLayout from "./components/AdminLayout";
import AdminDashboard from "./AdminDashboard";
import AdminUserManagement from "./AdminUserManagement";
import AdminCourseManagement from "./AdminCourseManagement";
import AdminChallengeManagement from "./AdminChallengeManagement";
import AdminHackathonManagement from "./AdminHackathonManagement";
import AdminCertificateManagement from "./AdminCertificateManagement";

export default function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: "#12121A", color: "#fff", border: "1px solid #1E1E2E" },
        }}
      />
      <Routes>
        <Route path="/" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<AdminUserManagement />} />
          <Route path="courses" element={<AdminCourseManagement />} />
          <Route path="challenges" element={<AdminChallengeManagement />} />
          <Route path="hackathons" element={<AdminHackathonManagement />} />
          <Route path="certificates" element={<AdminCertificateManagement />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </>
  );
}
