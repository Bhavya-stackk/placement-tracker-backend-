const StatCard = ({ label, value, icon: Icon, accent = "text-indigo" }) => {
  return (
    <div className="card flex items-center gap-4">
      <div className={`p-3 rounded-lg bg-surface ${accent}`}>
        <Icon size={22} />
      </div>
      <div>
        <p className="text-2xl font-mono font-semibold text-navy">{value}</p>
        <p className="text-sm text-ink-muted">{label}</p>
      </div>
    </div>
  );
};

export default StatCard;
