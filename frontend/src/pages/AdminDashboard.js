import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const API_BASE = "http://localhost:5000/api";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    users: 0,
    jobs: 0,
    applications: 0,
  });

  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);

  const [adminName, setAdminName] = useState("Admin"); // default

  // ✅ Fetch Data
  useEffect(() => {
    const fetchData = async () => {
      try {
        // ⚡ Replace with your actual backend routes
        const [usersRes, jobsRes, appsRes] = await Promise.all([
          axios.get(`${API_BASE}/ApplicationUser`),
          axios.get(`${API_BASE}/JobPost`),
          axios.get(`${API_BASE}/JobApplications`),
        ]);

        setUsers(usersRes.data);
        setJobs(jobsRes.data);
        setApplications(appsRes.data);

        setStats({
          users: usersRes.data.length,
          jobs: jobsRes.data.length,
          applications: appsRes.data.length,
        });

        // ✅ Example: Fetch logged-in admin details from localStorage or API
        const storedName = localStorage.getItem("adminName");
        if (storedName) {
          setAdminName(storedName);
        } else {
          setAdminName("Super Admin"); // fallback
        }
      } catch (err) {
        console.error("Error fetching admin data:", err);
      }
    };

    fetchData();
  }, []);

  // ✅ Data for Chart
  const chartData = [
    { name: "Users", value: stats.users },
    { name: "Jobs", value: stats.jobs },
    { name: "Applications", value: stats.applications },
  ];

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      {/* ✅ Admin Greeting */}
      <div style={headerStyle}>
        <h1 style={{ margin: 0 }}>👋 Welcome, {adminName}</h1>
        <p style={{ color: "#666", marginTop: "5px" }}>Here’s your dashboard overview</p>
      </div>

      {/* Stats Bar Chart */}
      <div style={{ marginBottom: "40px", height: "300px" }}>
        <h2>📊 Platform Overview</h2>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Legend />
            <Bar
              dataKey="value"
              fill="#007bff"
              barSize={60}
              radius={[10, 10, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Users Table */}
      <Section title="👥 Manage Users" data={users} columns={["id", "email", "role"]} />

      {/* Jobs Table */}
      <Section
        title="💼 Manage Jobs"
        data={jobs}
        columns={["id", "title", "companyName", "location"]}
      />

      {/* Applications Table */}
      <Section
        title="📨 Manage Applications"
        data={applications}
        columns={["id", "name", "jobPostId", "status"]}
      />
    </div>
  );
};

// ✅ Reusable Section Component
const Section = ({ title, data, columns }) => (
  <div style={{ marginBottom: "40px" }}>
    <h2>{title}</h2>
    <table style={tableStyle}>
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col} style={thStyle}>
              {col.toUpperCase()}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.length > 0 ? (
          data.map((item, idx) => (
            <tr key={idx}>
              {columns.map((col) => (
                <td key={col} style={tdStyle}>
                  {item[col]}
                </td>
              ))}
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={columns.length} style={{ textAlign: "center", padding: "10px" }}>
              No records found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);

// ✅ Inline Styles
const headerStyle = {
  background: "#f8f9fa",
  padding: "15px 20px",
  borderRadius: "12px",
  marginBottom: "20px",
  boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  marginTop: "10px",
  borderRadius: "8px",
  overflow: "hidden",
  boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
};

const thStyle = {
  border: "1px solid #ddd",
  padding: "12px",
  background: "#007bff",
  color: "white",
  textAlign: "left",
};

const tdStyle = {
  border: "1px solid #ddd",
  padding: "12px",
  background: "#fff",
};

export default AdminDashboard;
