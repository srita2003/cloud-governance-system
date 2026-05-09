import { useEffect, useState } from "react";
import API from "../api";
import { toast } from "react-toastify";

export default function AdminPanel() {

  const [requests, setRequests] = useState([]);
  const [summary, setSummary] = useState({});

  const [id, setId] = useState("");
  const [status, setStatus] = useState("Approved");
  const [notes, setNotes] = useState("");

  // ---------------- FETCH DATA ----------------
  const fetchData = async () => {
    try {
      const res = await API.get("/requests");
      setRequests(res.data);

      const sum = await API.get("/summary");
      setSummary(sum.data);

    } catch (err) {
      toast.error("Failed to load data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ---------------- MANUAL UPDATE (your feature kept) ----------------
  const updateById = async () => {
    if (!id) return toast.error("Enter Request ID");

    try {
      await API.put(`/requests/${id}/status`, {
        status,
        reviewer_notes: notes
      });

      toast.success("Request Updated");
      fetchData();
    } catch (err) {
      toast.error("Update failed");
    }
  };

  // ---------------- QUICK STATUS BUTTON ----------------
  const quickUpdate = async (reqId, newStatus) => {
    try {
      await API.put(`/requests/${reqId}/status`, {
        status: newStatus
      });

      toast.success(`Marked ${newStatus}`);
      fetchData();
    } catch (err) {
      toast.error("Failed update");
    }
  };

  // ---------------- EXPORT CSV ----------------
  const exportCSV = async () => {
    const res = await API.get("/export/csv", {
      responseType: "blob"
    });

    const url = window.URL.createObjectURL(new Blob([res.data]));
    const a = document.createElement("a");
    a.href = url;
    a.download = "requests.csv";
    a.click();
  };

  // ---------------- EXPORT JSON ----------------
  const exportJSON = async () => {
    const res = await API.get("/export/json");

    const blob = new Blob(
      [JSON.stringify(res.data, null, 2)],
      { type: "application/json" }
    );

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "requests.json";
    a.click();
  };

  return (
    <div className="p-6 space-y-6 bg-slate-50 min-h-screen">

      {/* ---------------- TITLE ---------------- */}
      <h1 className="text-2xl font-bold">
        Admin Panel - Cloud Governance
      </h1>

      {/* ---------------- SUMMARY ---------------- */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

        <div className="bg-white p-3 shadow rounded">
          Total: {summary.total}
        </div>

        <div className="bg-white p-3 shadow rounded">
          Approved: {summary.approved}
        </div>

        <div className="bg-white p-3 shadow rounded">
          Rejected: {summary.rejected}
        </div>

        <div className="bg-white p-3 shadow rounded">
          Active: {summary.active}
        </div>

        <div className="bg-white p-3 shadow rounded">
          Expired: {summary.expired}
        </div>

        <div className="bg-white p-3 shadow rounded text-red-600">
          High Cost: {summary.high_cost}
        </div>

      </div>

      {/* ---------------- EXPORT ---------------- */}
      <div className="bg-white p-4 rounded shadow">

        <h2 className="font-semibold mb-2">Export Reports</h2>

        <button
          onClick={exportCSV}
          className="bg-blue-600 text-white px-3 py-2 rounded mr-2"
        >
          CSV
        </button>

        <button
          onClick={exportJSON}
          className="bg-green-600 text-white px-3 py-2 rounded"
        >
          JSON
        </button>

      </div>

      {/* ---------------- TABLE ---------------- */}
      <div className="bg-white p-4 shadow rounded overflow-x-auto">

        <h2 className="font-semibold mb-3">Requests</h2>

        <table className="w-full border text-sm">

          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">ID</th>
              <th className="border p-2">Name</th>
              <th className="border p-2">Resource</th>
              <th className="border p-2">Env</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {requests.map((r) => (
              <tr key={r.id} className="text-center">

                <td className="border p-2">{r.id}</td>
                <td className="border p-2">{r.requester_name}</td>
                <td className="border p-2">{r.resource_type}</td>
                <td className="border p-2">{r.environment}</td>
                <td className="border p-2 font-semibold">
                  {r.status}
                </td>

                <td className="border p-2 space-x-1">

                  <button
                    onClick={() => quickUpdate(r.id, "Under Review")}
                    className="bg-yellow-500 text-white px-2 py-1 rounded"
                  >
                    Review
                  </button>

                  <button
                    onClick={() => quickUpdate(r.id, "Approved")}
                    className="bg-green-600 text-white px-2 py-1 rounded"
                  >
                    Approve
                  </button>

                  <button
                    onClick={() => quickUpdate(r.id, "Rejected")}
                    className="bg-red-600 text-white px-2 py-1 rounded"
                  >
                    Reject
                  </button>

                  <button
                    onClick={() => quickUpdate(r.id, "Active")}
                    className="bg-blue-600 text-white px-2 py-1 rounded"
                  >
                    Active
                  </button>

                  <button
                    onClick={() => quickUpdate(r.id, "Closed")}
                    className="bg-gray-700 text-white px-2 py-1 rounded"
                  >
                    Close
                  </button>

                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>

      {/* ---------------- MANUAL UPDATE (your original feature kept) ---------------- */}
      <div className="bg-white p-4 shadow rounded max-w-md">

        <h2 className="font-semibold mb-2">
          Manual Update (By ID)
        </h2>

        <input
          className="border p-2 w-full mb-2"
          placeholder="Request ID"
          onChange={(e) => setId(e.target.value)}
        />

        <select
          className="border p-2 w-full mb-2"
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>Approved</option>
          <option>Rejected</option>
          <option>Active</option>
          <option>Expired</option>
          <option>Closed</option>
        </select>

        <textarea
          className="border p-2 w-full mb-2"
          placeholder="Reviewer Notes"
          onChange={(e) => setNotes(e.target.value)}
        />

        <button
          onClick={updateById}
          className="bg-green-600 text-white w-full py-2 rounded"
        >
          Update
        </button>

      </div>

    </div>
  );
}