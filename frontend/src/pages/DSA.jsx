import { useEffect, useState } from "react";
import { BarChart, Bar, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import axiosInstance from "../api/axiosInstance";
import AppLayout from "../components/AppLayout";

const DSA = () => {
  const [dsa, setDsa] = useState({ easy: 0, medium: 0, hard: 0 });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await axiosInstance.get("/auth/profile");
        setDsa({
          easy: data.dsa?.easy || 0,
          medium: data.dsa?.medium || 0,
          hard: data.dsa?.hard || 0,
        });
      } catch (err) {
        setError(err.response?.data?.message || "Could not load DSA progress.");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (field, value) => {
    const num = Math.max(0, Number(value) || 0);
    setDsa((prev) => ({ ...prev, [field]: num }));
    setSaved(false);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError("");
    try {
      setSaving(true);
      await axiosInstance.put("/auth/dsa", dsa);
      setSaved(true);
    } catch (err) {
      setError(err.response?.data?.message || "Could not save progress.");
    } finally {
      setSaving(false);
    }
  };

  const total = dsa.easy + dsa.medium + dsa.hard;
  const chartData = [
    { level: "Easy", solved: dsa.easy, fill: "#2F9E44" },
    { level: "Medium", solved: dsa.medium, fill: "#F08C00" },
    { level: "Hard", solved: dsa.hard, fill: "#E03131" },
  ];

  return (
    <AppLayout>
      <h1 className="text-2xl font-display font-semibold text-navy mb-1">
        DSA Progress
      </h1>
      <p className="text-ink-muted text-sm mb-6">
        Update your solved counts after every practice session.
      </p>

      {error && (
        <p className="bg-danger/10 text-danger text-sm rounded-lg px-3 py-2 mb-4">
          {error}
        </p>
      )}

      {loading ? (
        <p className="text-ink-muted">Loading...</p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <form onSubmit={handleSave} className="card flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <p className="font-medium text-navy">Solved Questions</p>
              <p className="font-mono text-sm text-ink-muted">
                Total: <span className="text-navy font-semibold">{total}</span>
              </p>
            </div>

            <div>
              <label className="label">Easy</label>
              <input
                type="number"
                min="0"
                value={dsa.easy}
                onChange={(e) => handleChange("easy", e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label className="label">Medium</label>
              <input
                type="number"
                min="0"
                value={dsa.medium}
                onChange={(e) => handleChange("medium", e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label className="label">Hard</label>
              <input
                type="number"
                min="0"
                value={dsa.hard}
                onChange={(e) => handleChange("hard", e.target.value)}
                className="input-field"
              />
            </div>

            <button type="submit" disabled={saving} className="btn-primary mt-2">
              {saving ? "Saving..." : "Save Progress"}
            </button>
            {saved && (
              <p className="text-success text-sm text-center">Progress saved!</p>
            )}
          </form>

          <div className="card">
            <p className="font-medium text-navy mb-4">Breakdown by Difficulty</p>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="level" tick={{ fontSize: 12, fill: "#6B7280" }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#6B7280" }} />
                <Tooltip />
                <Bar dataKey="solved" radius={[6, 6, 0, 0]}>
                  {chartData.map((entry) => (
                    <Cell key={entry.level} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </AppLayout>
  );
};

export default DSA;
