import { useEffect, useState, useCallback } from "react";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";
import axiosInstance from "../api/axiosInstance";
import AppLayout from "../components/AppLayout";
import StatusBadge from "../components/StatusBadge";
import CompanyModal from "../components/CompanyModal";
import ConfirmDialog from "../components/ConfirmDialog";

const Companies = () => {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingCompany, setEditingCompany] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchCompanies = useCallback(async (searchTerm = "") => {
    try {
      setLoading(true);
      const { data } = await axiosInstance.get("/companies", {
        params: searchTerm ? { search: searchTerm } : {},
      });
      setCompanies(data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Could not load companies.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCompanies();
  }, [fetchCompanies]);

  // debounce search so we don't fire a request on every keystroke
  useEffect(() => {
    const timeout = setTimeout(() => {
      fetchCompanies(search);
    }, 350);
    return () => clearTimeout(timeout);
  }, [search, fetchCompanies]);

  const openAddModal = () => {
    setEditingCompany(null);
    setModalOpen(true);
  };

  const openEditModal = (company) => {
    setEditingCompany(company);
    setModalOpen(true);
  };

  const handleSave = async (formData) => {
    if (editingCompany) {
      const { data } = await axiosInstance.put(`/companies/${editingCompany._id}`, formData);
      setCompanies((prev) => prev.map((c) => (c._id === data._id ? data : c)));
    } else {
      const { data } = await axiosInstance.post("/companies", formData);
      setCompanies((prev) => [data, ...prev]);
    }
    setModalOpen(false);
  };

  const handleDelete = async () => {
    try {
      await axiosInstance.delete(`/companies/${deleteTarget._id}`);
      setCompanies((prev) => prev.filter((c) => c._id !== deleteTarget._id));
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete this entry.");
    } finally {
      setDeleteTarget(null);
    }
  };

  return (
    <AppLayout>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-display font-semibold text-navy">
            Company Tracker
          </h1>
          <p className="text-ink-muted text-sm">
            Every company you've applied to, in one place.
          </p>
        </div>
        <button onClick={openAddModal} className="btn-primary flex items-center gap-2">
          <Plus size={18} />
          Add Company
        </button>
      </div>

      <div className="relative mb-5 max-w-sm">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
        />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by company or role..."
          className="input-field pl-10"
        />
      </div>

      {error && (
        <p className="bg-danger/10 text-danger text-sm rounded-lg px-3 py-2 mb-4">
          {error}
        </p>
      )}

      <div className="card p-0 overflow-hidden">
        {loading ? (
          <p className="text-ink-muted p-5">Loading companies...</p>
        ) : companies.length === 0 ? (
          <div className="text-center py-12 px-4">
            <p className="text-ink font-medium mb-1">No companies yet</p>
            <p className="text-ink-muted text-sm">
              Click "Add Company" to log your first application.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-surface text-left text-ink-muted">
                  <th className="px-5 py-3 font-medium">Company</th>
                  <th className="px-5 py-3 font-medium">Role</th>
                  <th className="px-5 py-3 font-medium">Date Applied</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {companies.map((company) => (
                  <tr key={company._id} className="border-t border-gray-100">
                    <td className="px-5 py-3 font-medium text-navy">
                      {company.companyName}
                    </td>
                    <td className="px-5 py-3 text-ink-muted">{company.role}</td>
                    <td className="px-5 py-3 text-ink-muted font-mono text-xs">
                      {new Date(company.dateApplied).toLocaleDateString()}
                    </td>
                    <td className="px-5 py-3">
                      <StatusBadge status={company.status} />
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => openEditModal(company)}
                          className="p-1.5 text-ink-muted hover:text-indigo transition-colors"
                          aria-label="Edit"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(company)}
                          className="p-1.5 text-ink-muted hover:text-danger transition-colors"
                          aria-label="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modalOpen && (
        <CompanyModal
          company={editingCompany}
          onClose={() => setModalOpen(false)}
          onSave={handleSave}
        />
      )}

      {deleteTarget && (
        <ConfirmDialog
          message={`Delete the entry for "${deleteTarget.companyName}"? This can't be undone.`}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </AppLayout>
  );
};

export default Companies;
