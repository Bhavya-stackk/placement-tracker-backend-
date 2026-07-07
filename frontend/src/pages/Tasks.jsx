import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import axiosInstance from "../api/axiosInstance";
import AppLayout from "../components/AppLayout";
import TaskModal from "../components/TaskModal";
import ConfirmDialog from "../components/ConfirmDialog";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const { data } = await axiosInstance.get("/tasks");
      setTasks(data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Could not load tasks.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const openAddModal = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleSave = async (formData) => {
    if (editingTask) {
      const { data } = await axiosInstance.put(`/tasks/${editingTask._id}`, formData);
      setTasks((prev) => prev.map((t) => (t._id === data._id ? data : t)));
    } else {
      const { data } = await axiosInstance.post("/tasks", formData);
      setTasks((prev) => [data, ...prev]);
    }
    setModalOpen(false);
  };

  const toggleCompleted = async (task) => {
    try {
      const { data } = await axiosInstance.put(`/tasks/${task._id}`, {
        completed: !task.completed,
      });
      setTasks((prev) => prev.map((t) => (t._id === data._id ? data : t)));
    } catch (err) {
      setError(err.response?.data?.message || "Could not update task.");
    }
  };

  const handleDelete = async () => {
    try {
      await axiosInstance.delete(`/tasks/${deleteTarget._id}`);
      setTasks((prev) => prev.filter((t) => t._id !== deleteTarget._id));
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete this task.");
    } finally {
      setDeleteTarget(null);
    }
  };

  const isOverdue = (task) =>
    !task.completed && new Date(task.deadline) < new Date(new Date().toDateString());

  return (
    <AppLayout>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-display font-semibold text-navy">Task Manager</h1>
          <p className="text-ink-muted text-sm">
            Prep tasks, assignments, and to-dos for placement season.
          </p>
        </div>
        <button onClick={openAddModal} className="btn-primary flex items-center gap-2">
          <Plus size={18} />
          Add Task
        </button>
      </div>

      {error && (
        <p className="bg-danger/10 text-danger text-sm rounded-lg px-3 py-2 mb-4">
          {error}
        </p>
      )}

      {loading ? (
        <p className="text-ink-muted">Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-ink font-medium mb-1">No tasks yet</p>
          <p className="text-ink-muted text-sm">
            Click "Add Task" to plan your next prep step.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="card flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3 min-w-0">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleCompleted(task)}
                  className="w-4 h-4 accent-indigo shrink-0"
                  aria-label="Mark as completed"
                />
                <div className="min-w-0">
                  <p
                    className={`font-medium truncate ${
                      task.completed ? "line-through text-ink-muted" : "text-navy"
                    }`}
                  >
                    {task.taskName}
                  </p>
                  <p
                    className={`text-xs font-mono ${
                      isOverdue(task) ? "text-danger" : "text-ink-muted"
                    }`}
                  >
                    Due {new Date(task.deadline).toLocaleDateString()}
                    {isOverdue(task) ? " · Overdue" : ""}
                  </p>
                </div>
              </div>

              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => openEditModal(task)}
                  className="p-1.5 text-ink-muted hover:text-indigo transition-colors"
                  aria-label="Edit"
                >
                  <Pencil size={16} />
                </button>
                <button
                  onClick={() => setDeleteTarget(task)}
                  className="p-1.5 text-ink-muted hover:text-danger transition-colors"
                  aria-label="Delete"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <TaskModal
          task={editingTask}
          onClose={() => setModalOpen(false)}
          onSave={handleSave}
        />
      )}

      {deleteTarget && (
        <ConfirmDialog
          message={`Delete the task "${deleteTarget.taskName}"? This can't be undone.`}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </AppLayout>
  );
};

export default Tasks;
