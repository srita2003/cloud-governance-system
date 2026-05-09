import { useState } from "react";
import API from "../api";
import { toast } from "react-toastify";

export default function RequestForm() {

  const [form, setForm] = useState({
    requester_name: "",
    department: "",
    resource_type: "Compute",
    purpose: "",
    environment: "Dev",
    expected_duration: "",
    estimated_usage: "Low",
    access_requirement: "",
    owner: ""   // ✅ FIX: added owner
  });

  const [errors, setErrors] = useState({});

  // ---------------- COST LOGIC ----------------
  const calculateCost = () => {
    if (form.resource_type === "Compute") {
      return form.estimated_usage === "High" ? "High" : "Medium";
    } else if (form.resource_type === "Database") return "High";
    else if (form.resource_type === "Storage") return "Low";
    else if (form.resource_type === "Network") return "Medium";
    return "Medium";
  };

  const cost = calculateCost();

  const showCostPreview =
    form.resource_type &&
    form.estimated_usage &&
    form.expected_duration;

  // ---------------- VALIDATION ----------------
  const validate = () => {
    let err = {};

    if (!form.requester_name) err.requester_name = "Name is required";
    if (!form.department) err.department = "Department is required";
    if (!form.purpose) err.purpose = "Purpose is required";

    if (!form.expected_duration)
      err.expected_duration = "Duration is required";

    if (form.expected_duration <= 0)
      err.expected_duration = "Duration must be greater than 0";

    if (!form.access_requirement)
      err.access_requirement = "Access requirement is required";

    if (!form.owner) err.owner = "Owner is required"; // ✅ FIX

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  // ---------------- SUBMIT ----------------
  const submit = async () => {
    if (!validate()) {
      toast.error("Please fix errors before submitting");
      return;
    }

    try {
      await API.post("/requests", form);

      toast.success("Request submitted successfully!");

      setForm({
        requester_name: "",
        department: "",
        resource_type: "Compute",
        purpose: "",
        environment: "Dev",
        expected_duration: "",
        estimated_usage: "Low",
        access_requirement: "",
        owner: "" // reset
      });

      setErrors({});
    } catch (err) {
      toast.error(err.response?.data?.error || "Submission failed");
    }
  };

  const inputStyle =
    "border p-2 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400";

  return (
    <div className="flex justify-center p-6">
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-2xl">

        <h2 className="text-2xl font-bold mb-6 text-center">
          Create Cloud Resource Request
        </h2>

        {/* ---------------- BASIC INFO ---------------- */}
        <div className="mb-6">
          <h3 className="font-semibold mb-3 text-gray-700">
            👤 Basic Information
          </h3>

          <input
            className={inputStyle}
            placeholder="Requester Name"
            value={form.requester_name}
            onChange={(e) =>
              setForm({ ...form, requester_name: e.target.value })
            }
          />

          {errors.requester_name && (
            <p className="text-red-500 text-sm">{errors.requester_name}</p>
          )}

          <input
            className={`${inputStyle} mt-3`}
            placeholder="Department"
            value={form.department}
            onChange={(e) =>
              setForm({ ...form, department: e.target.value })
            }
          />

          {errors.department && (
            <p className="text-red-500 text-sm">{errors.department}</p>
          )}

          {/* ✅ FIX: OWNER FIELD */}
          <input
            className={`${inputStyle} mt-3`}
            placeholder="Owner (Email or Name)"
            value={form.owner}
            onChange={(e) =>
              setForm({ ...form, owner: e.target.value })
            }
          />

          {errors.owner && (
            <p className="text-red-500 text-sm">{errors.owner}</p>
          )}
        </div>

        {/* ---------------- RESOURCE DETAILS ---------------- */}
        <div className="mb-6">
          <h3 className="font-semibold mb-3 text-gray-700">
            ☁ Resource Details
          </h3>

          <select
            className={inputStyle}
            value={form.resource_type}
            onChange={(e) =>
              setForm({ ...form, resource_type: e.target.value })
            }
          >
            <option>Compute</option>
            <option>Storage</option>
            <option>Database</option>
            <option>Network</option>
          </select>

          <textarea
            className={`${inputStyle} mt-3`}
            placeholder="Purpose"
            value={form.purpose}
            onChange={(e) =>
              setForm({ ...form, purpose: e.target.value })
            }
          />

          {errors.purpose && (
            <p className="text-red-500 text-sm">{errors.purpose}</p>
          )}

          <select
            className={`${inputStyle} mt-3`}
            value={form.environment}
            onChange={(e) =>
              setForm({ ...form, environment: e.target.value })
            }
          >
            <option value="Dev">Dev</option>
            <option value="Test">Test</option>
            <option value="Prod">Prod</option>
          </select>

          <input
            className={`${inputStyle} mt-3`}
            type="number"
            placeholder="Duration (in days)"
            value={form.expected_duration}
            onChange={(e) =>
              setForm({
                ...form,
                expected_duration: e.target.value
              })
            }
          />

          {errors.expected_duration && (
            <p className="text-red-500 text-sm">
              {errors.expected_duration}
            </p>
          )}

          <select
            className={`${inputStyle} mt-3`}
            value={form.estimated_usage}
            onChange={(e) =>
              setForm({ ...form, estimated_usage: e.target.value })
            }
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>

        {/* ---------------- ACCESS ---------------- */}
        <div className="mb-6">
          <h3 className="font-semibold mb-3 text-gray-700">
            🔐 Access Requirement
          </h3>

          <input
            className={inputStyle}
            placeholder="Access Requirement"
            value={form.access_requirement}
            onChange={(e) =>
              setForm({
                ...form,
                access_requirement: e.target.value
              })
            }
          />

          {errors.access_requirement && (
            <p className="text-red-500 text-sm">
              {errors.access_requirement}
            </p>
          )}
        </div>

        {/* ---------------- COST PREVIEW ---------------- */}
        {showCostPreview && (
          <div className="mb-6 p-4 rounded-lg bg-gray-100 border">
            <p className="font-semibold text-gray-700">
              💰 Estimated Cost Category:
            </p>

            <p
              className={`text-lg font-bold mt-1 ${
                cost === "High"
                  ? "text-red-600"
                  : cost === "Medium"
                  ? "text-yellow-600"
                  : "text-green-600"
              }`}
            >
              {cost}
            </p>
          </div>
        )}

        {/* SUBMIT */}
        <button
          onClick={submit}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Submit Request
        </button>

      </div>
    </div>
  );
}