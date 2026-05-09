import { useEffect, useState } from "react";
import API from "../api";

export default function Reports() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await API.get("/requests");
      setRequests(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const exportCSV = () => {
    window.open("http://127.0.0.1:5000/api/export/csv");
  };

  const exportJSON = () => {
    window.open("http://127.0.0.1:5000/api/export/json");
  };

  return (
    <div>

      <h1 className="text-3xl font-bold mb-6">
        Final Governance Report
      </h1>

      {/* EXPORT BUTTONS */}
      <div className="flex gap-4 mb-6">

        <button
          onClick={exportCSV}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Export CSV
        </button>

        <button
          onClick={exportJSON}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Export JSON
        </button>

      </div>

      {/* REPORT TABLE */}
      <div className="bg-white shadow-lg rounded-xl overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Requester</th>
              <th className="p-3 text-left">Resource</th>
              <th className="p-3 text-left">Environment</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Cost</th>
              <th className="p-3 text-left">Owner</th>
            </tr>
          </thead>

          <tbody>

            {requests.map((r) => (
              <tr
                key={r.id}
                className="border-t"
              >
                <td className="p-3">
                  {r.requester_name}
                </td>

                <td className="p-3">
                  {r.resource_type}
                </td>

                <td className="p-3">
                  {r.environment}
                </td>

                <td className="p-3">
                  {r.status}
                </td>

                <td className="p-3">
                  {r.cost_category}
                </td>

                <td className="p-3">
                  {r.owner}
                </td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}