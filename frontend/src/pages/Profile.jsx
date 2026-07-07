import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import AppLayout from "../components/AppLayout";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { updateStoredUser } = useAuth();
  const [form, setForm] = useState({
    name: "",
    college: "",
    branch: "",
    graduationYear: "",
    skills: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await axiosInstance.get("/auth/profile");
        setForm({
          name: data.name || "",
          college: data.college || "",
          branch: data.branch || "",
          graduationYear: data.graduationYear || "",
          skills: (data.skills || []).join(", "),
        });
      } catch (err) {
        setError(err.response?.data?.message || "Could not load profile.");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSaved(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim()) {
      setError("Name cannot be empty.");
      return;
    }

    try {
      setSaving(true);
      const { data } = await axiosInstance.put("/auth/profile", {
        ...form,
        graduationYear: form.graduationYear ? Number(form.graduationYear) : null,
      });
      updateStoredUser({ name: data.name });
      setSaved(true);
    } catch (err) {
      setError(err.response?.data?.message || "Could not save profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppLayout>
      <h1 className="text-2xl font-display font-semibold text-navy mb-1">Profile</h1>
      <p className="text-ink-muted text-sm mb-6">
        Keep your academic details up to date.
      </p>

      {error && (
        <p className="bg-danger/10 text-danger text-sm rounded-lg px-3 py-2 mb-4">
          {error}
        </p>
      )}

      {loading ? (
        <p className="text-ink-muted">Loading profile...</p>
      ) : (
        <form onSubmit={handleSubmit} className="card max-w-lg flex flex-col gap-4">
          <div>
            <label className="label">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="input-field"
            />
          </div>

          <div>
            <label className="label">College</label>
            <input
              type="text"
              name="college"
              value={form.college}
              onChange={handleChange}
              className="input-field"
              placeholder="e.g. XYZ Institute of Technology"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Branch</label>
              <input
                type="text"
                name="branch"
                value={form.branch}
                onChange={handleChange}
                className="input-field"
                placeholder="e.g. CSE"
              />
            </div>
            <div>
              <label className="label">Graduation Year</label>
              <input
                type="number"
                name="graduationYear"
                value={form.graduationYear}
                onChange={handleChange}
                className="input-field"
                placeholder="e.g. 2027"
              />
            </div>
          </div>

          <div>
            <label className="label">Skills (comma-separated)</label>
            <input
              type="text"
              name="skills"
              value={form.skills}
              onChange={handleChange}
              className="input-field"
              placeholder="e.g. React, Node.js, MongoDB"
            />
          </div>

          <button type="submit" disabled={saving} className="btn-primary mt-2">
            {saving ? "Saving..." : "Save Changes"}
          </button>
          {saved && <p className="text-success text-sm text-center">Profile saved!</p>}
        </form>
      )}
    </AppLayout>
  );
};

export default Profile;
