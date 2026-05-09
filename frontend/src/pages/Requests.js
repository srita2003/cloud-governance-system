import { useEffect, useState } from "react";
import API from "../api";

export default function Requests() {

  const [data, setData] = useState([]);

  // SEARCH + FILTER STATES
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [envFilter, setEnvFilter] = useState("");
  const [resourceFilter, setResourceFilter] = useState("");
  const [costFilter, setCostFilter] = useState("");

  useEffect(() => {
    API.get("/requests").then(res => setData(res.data));
  }, []);

  // FILTER LOGIC
  const filtered = data.filter((r) => {

    const matchSearch =
      r.requester_name.toLowerCase().includes(search.toLowerCase());

    const matchStatus =
      statusFilter === "" || r.status === statusFilter;

    const matchEnv =
      envFilter === "" || r.environment === envFilter;

    const matchResource =
      resourceFilter === "" || r.resource_type === resourceFilter;

    const matchCost =
      costFilter === "" || r.cost_category === costFilter;

    return (
      matchSearch &&
      matchStatus &&
      matchEnv &&
      matchResource &&
      matchCost
    );
  });

  const badge = (status) => {
    const map = {
      Submitted: "bg-blue-100 text-blue-700",
      "Under Review": "bg-yellow-100 text-yellow-700",
      Approved: "bg-green-100 text-green-700",
      Rejected: "bg-red-100 text-red-700",
      Active: "bg-purple-100 text-purple-700",
      Expired: "bg-gray-200 text-gray-700",
      Closed: "bg-gray-300 text-gray-800"
    };
    return map[status] || "bg-gray-100";
  };

  return (
    <div className="p-6">

      <h2 className="text-2xl font-bold mb-4">
        Requests Dashboard
      </h2>

      {/* SEARCH + FILTERS */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-6">

        {/* SEARCH */}
        <input
          className="border p-2 rounded"
          placeholder="Search requester..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* STATUS */}
        <select
          className="border p-2 rounded"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All Status</option>
          <option>Submitted</option>
          <option>Under Review</option>
          <option>Approved</option>
          <option>Rejected</option>
          <option>Active</option>
          <option>Expired</option>
          <option>Closed</option>
        </select>

        {/* ENV */}
        <select
          className="border p-2 rounded"
          value={envFilter}
          onChange={(e) => setEnvFilter(e.target.value)}
        >
          <option value="">All Environments</option>
          <option>Dev</option>
          <option>Test</option>
          <option>Prod</option>
        </select>

        {/* RESOURCE */}
        <select
          className="border p-2 rounded"
          value={resourceFilter}
          onChange={(e) => setResourceFilter(e.target.value)}
        >
          <option value="">All Resources</option>
          <option>Compute</option>
          <option>Storage</option>
          <option>Database</option>
          <option>Network</option>
        </select>

        {/* COST */}
        <select
          className="border p-2 rounded"
          value={costFilter}
          onChange={(e) => setCostFilter(e.target.value)}
        >
          <option value="">All Cost</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {filtered.map((r) => (

          <div
            key={r.id}
            className="bg-white rounded-2xl shadow-lg p-5 border"
          >

            <div className="flex justify-between">

              <h3 className="font-bold text-lg">
                {r.requester_name}
              </h3>

              <span
                className={`text-xs px-3 py-1 rounded-full ${badge(r.status)}`}
              >
                {r.status}
              </span>

            </div>

            <p className="text-gray-500 text-sm">
              {r.department}
            </p>

            {/* RESOURCE DETAILS */}
            <div className="mt-4 text-sm space-y-1">

              <p><b>Type:</b> {r.resource_type}</p>

              <p><b>Env:</b> {r.environment}</p>

              <p><b>Cost Category:</b> {r.cost_category}</p>

              <p>
                <b>Owner:</b>{" "}
                {r.owner ? r.owner : "Not Assigned"}
              </p>

              <p>
                <b>Reviewer Notes:</b>{" "}
                {r.reviewer_notes
                  ? r.reviewer_notes
                  : "N/A"}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}