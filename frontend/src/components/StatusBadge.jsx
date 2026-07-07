const STATUS_STYLES = {
  Applied: "bg-gray-100 text-gray-600",
  OA: "bg-indigo/10 text-indigo",
  Cleared: "bg-amber/15 text-amber",
  "Interview Scheduled": "bg-warning/10 text-warning",
  Selected: "bg-success/10 text-success",
  Rejected: "bg-danger/10 text-danger",
};

const StatusBadge = ({ status }) => {
  const style = STATUS_STYLES[status] || "bg-gray-100 text-gray-600";
  return (
    <span
      className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap ${style}`}
    >
      {status}
    </span>
  );
};

export default StatusBadge;
