import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { STATUS_OPTIONS } from "../constants";

// company = null -> "Add" mode. company = object -> "Edit" mode.
const CompanyModal = ({ company, onClose, onSave }) => {
  const [form, setForm] = useState({
    companyName: "",
    role: "",
    dateApplied: "",
    status: "Applied",
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (company) {
      setForm({
        companyName: company.companyName || "",
        role: company.role || "",
        // dateApplied comes back as an ISO string; the <input type="date"> needs YYYY-MM-DD
        dateApplied: company.dateApplied ? company.dateApplied.slice(0, 10) : "",
        status: company.status || "Applied",
      });
    }
  }, [company]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.companyName.trim() || !form.role.trim() || !form.dateApplied) {
      setError("Please fill in company name, role and date applied.");
      return;
    }

    try {
      setSaving(true);
      await onSave(form);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl w-full max-w-md p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-ink-muted hover:text-ink"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <h2 className="text-lg font-display font-semibold mb-4">
          {company ? "Edit Company" : "Add Company"}
        </h2>

        {error && (
          <p className="bg-danger/10 text-danger text-sm rounded-lg px-3 py-2 mb-4">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="label">Company Name</label>
            <input
              type="text"
              name="companyName"
              value={form.companyName}
              onChange={handleChange}
              className="input-field"
              placeholder="e.g. Google"
            />
          </div>

          <div>
            <label className="label">Role</label>
            <input
              type="text"
              name="role"
              value={form.role}
              onChange={handleChange}
              className="input-field"
              placeholder="e.g. SDE Intern"
            />
          </div>

          <div>
            <label className="label">Date Applied</label>
            <input
              type="date"
              name="dateApplied"
              value={form.dateApplied}
              onChange={handleChange}
              className="input-field"
            />
          </div>

          <div>
            <label className="label">Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="input-field"
            >
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-3 mt-2">
            <button type="submit" disabled={saving} className="btn-primary flex-1">
              {saving ? "Saving..." : "Save"}
            </button>
            <button type="button" onClick={onClose} className="btn-secondary flex-1">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CompanyModal;
