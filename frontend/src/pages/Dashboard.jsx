import { useEffect, useState } from "react";
import { Building2, ListChecks, CalendarClock, Code2 } from "lucide-react";
import axiosInstance from "../api/axiosInstance";
import AppLayout from "../components/AppLayout";
import StatCard from "../components/StatCard";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await axiosInstance.get("/dashboard");
        setStats(data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Could not load dashboard data. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <AppLayout>
      <h1 className="text-2xl font-display font-semibold text-navy mb-1">
        Welcome, {user?.name?.split(" ")[0]} 👋
      </h1>
      <p className="text-ink-muted mb-8">
        Here's where things stand with your placement prep.
      </p>

      {error && (
        <p className="bg-danger/10 text-danger text-sm rounded-lg px-3 py-2 mb-6">
          {error}
        </p>
      )}

      {loading ? (
        <p className="text-ink-muted">Loading dashboard...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Companies Applied"
            value={stats?.totalCompanies ?? 0}
            icon={Building2}
            accent="text-indigo"
          />
          <StatCard
            label="DSA Questions Solved"
            value={stats?.dsaSolved ?? 0}
            icon={Code2}
            accent="text-amber"
          />
          <StatCard
            label="Pending Tasks"
            value={stats?.pendingTasks ?? 0}
            icon={ListChecks}
            accent="text-warning"
          />
          <StatCard
            label="Upcoming Interviews"
            value={stats?.upcomingInterviews ?? 0}
            icon={CalendarClock}
            accent="text-success"
          />
        </div>
      )}
    </AppLayout>
  );
};

export default Dashboard;
