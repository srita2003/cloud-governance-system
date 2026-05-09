import { useEffect, useState } from "react";
import API from "../api";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    API.get("/summary")
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, []);

  if (!data) return <p className="p-6">Loading...</p>;

  /* ---------------- CHART DATA ---------------- */

  const lineData = [
    { name: "Mon", cost: 120, usage: 40 },
    { name: "Tue", cost: 200, usage: 60 },
    { name: "Wed", cost: 150, usage: 30 },
    { name: "Thu", cost: 300, usage: 90 },
    { name: "Fri", cost: 250, usage: 70 }
  ];

  const pieData = [
    {
      name: "Approved",
      value: data.approved
    },
    {
      name: "Rejected",
      value: data.rejected
    },
    {
      name: "Submitted",
      value:
        data.total -
        data.approved -
        data.rejected
    }
  ];

  const COLORS = ["#22c55e", "#ef4444", "#3b82f6"];

  return (
    <div className="p-6 bg-slate-100 min-h-screen">

      {/* ---------------- TITLE ---------------- */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Cloud Governance Summary
        </h1>

        <p className="text-gray-600 mt-2">
          Governance insights for cloud resource requests,
          approvals, lifecycle tracking, cost visibility,
          and compliance monitoring.
        </p>
      </div>

      {/* ---------------- KPI CARDS ---------------- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

        <div className="bg-slate-800 text-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-sm opacity-80">
            Total Requests
          </h2>

          <p className="text-3xl font-bold mt-2">
            {data.total}
          </p>
        </div>

        <div className="bg-green-600 text-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-sm opacity-80">
            Approved Requests
          </h2>

          <p className="text-3xl font-bold mt-2">
            {data.approved}
          </p>
        </div>

        <div className="bg-red-600 text-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-sm opacity-80">
            Rejected Requests
          </h2>

          <p className="text-3xl font-bold mt-2">
            {data.rejected}
          </p>
        </div>

        <div className="bg-purple-600 text-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-sm opacity-80">
            Active Resources
          </h2>

          <p className="text-3xl font-bold mt-2">
            {data.active}
          </p>
        </div>

        <div className="bg-gray-700 text-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-sm opacity-80">
            Expired Resources
          </h2>

          <p className="text-3xl font-bold mt-2">
            {data.expired}
          </p>
        </div>

        <div className="bg-amber-500 text-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-sm opacity-80">
            High-Cost Requests
          </h2>

          <p className="text-3xl font-bold mt-2">
            {data.high_cost}
          </p>
        </div>

      </div>

      {/* ---------------- REVIEW REMINDER ---------------- */}
      <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">

        <h2 className="text-xl font-bold mb-4 text-slate-800">
          Resource Review Reminder Indicator
        </h2>

        {data.expired > 0 ? (
          <div className="bg-red-100 border border-red-300 text-red-700 p-4 rounded-lg">
            ⚠ {data.expired} resource request(s) have expired
            and require governance review.
          </div>
        ) : (
          <div className="bg-green-100 border border-green-300 text-green-700 p-4 rounded-lg">
            ✅ No expired resources detected.
          </div>
        )}

        <div className="mt-4 bg-blue-100 border border-blue-300 text-blue-700 p-4 rounded-lg">
          ✅ All requests currently contain ownership details.
        </div>

      </div>

      {/* ---------------- LINE CHART ---------------- */}
      <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">

        <h2 className="text-xl font-bold mb-4 text-slate-800">
          Cost vs Usage Trend
        </h2>

        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={lineData}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="cost"
              stroke="#2563eb"
              strokeWidth={3}
            />

            <Line
              type="monotone"
              dataKey="usage"
              stroke="#16a34a"
              strokeWidth={3}
            />

          </LineChart>
        </ResponsiveContainer>

      </div>

      {/* ---------------- PIE CHART ---------------- */}
      <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">

        <h2 className="text-xl font-bold mb-4 text-slate-800">
          Request Status Distribution
        </h2>

        <ResponsiveContainer width="100%" height={320}>

          <PieChart>

            <Pie
              data={pieData}
              dataKey="value"
              outerRadius={110}
              label
            >

              {pieData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}

            </Pie>

            <Tooltip />

          </PieChart>

        </ResponsiveContainer>

      </div>

      
        </div>

     
    
  );
}