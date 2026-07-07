import { useState, useEffect } from "react";
import { X } from "lucide-react";

// task = null -> "Add" mode. task = object -> "Edit" mode.
const TaskModal = ({ task, onClose, onSave }) => {
  const [form, setForm] = useState({
    taskName: "",
    deadline: "",
    completed: false,
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (task) {
      setForm({
        taskName: task.taskName || "",
        deadline: task.deadline ? task.deadline.slice(0, 10) : "",
        completed: task.completed || false,
      });
    }
  }, [task]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.taskName.trim() || !form.deadline) {
      setError("Please fill in task name and deadline.");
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
          {task ? "Edit Task" : "Add Task"}
        </h2>

        {error && (
          <p className="bg-danger/10 text-danger text-sm rounded-lg px-3 py-2 mb-4">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="label">Task Name</label>
            <input
              type="text"
              name="taskName"
              value={form.taskName}
              onChange={handleChange}
              className="input-field"
              placeholder="e.g. Solve 5 DP problems"
            />
          </div>

          <div>
            <label className="label">Deadline</label>
            <input
              type="date"
              name="deadline"
              value={form.deadline}
              onChange={handleChange}
              className="input-field"
            />
          </div>

          <label className="flex items-center gap-2 text-sm text-ink-muted">
            <input
              type="checkbox"
              name="completed"
              checked={form.completed}
              onChange={handleChange}
              className="w-4 h-4 accent-indigo"
            />
            Mark as completed
          </label>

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

export default TaskModal;
